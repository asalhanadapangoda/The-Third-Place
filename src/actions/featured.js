"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requirePermission } from "@/lib/supabase/admin";
import { deleteCloudinaryImage } from "@/lib/cloudinary/config";
import { menuItemSchema, slugify } from "@/lib/utils/validation";
import { isValidUuid, PERMISSIONS } from "@/lib/security/permissions";
import { logAuditEvent } from "@/lib/security/audit";
import { logServerError } from "@/lib/security/logger";

export async function saveFeaturedBeverage(payload) {
  const admin = await requirePermission(PERMISSIONS.MANAGE_MENU);
  const parsed = menuItemSchema.safeParse({
    ...payload,
    is_available: true,
    is_featured: true,
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Invalid beverage data.",
    };
  }

  const data = parsed.data;
  const supabase = await createClient();

  const record = {
    category_id: data.category_id,
    name: data.name,
    slug:
      slugify(data.name) +
      (data.id ? "" : `-${Date.now().toString().slice(-4)}`),
    description: data.description || null,
    price_lkr: data.price_lkr,
    image_url: data.image_url || null,
    image_public_id: data.image_public_id || null,
    tag: data.tag || null,
    is_available: true,
    is_featured: true,
    display_order: data.display_order,
  };

  let error;
  let resourceId = data.id || null;

  if (data.id) {
    delete record.slug;
    ({ error } = await supabase
      .from("menu_items")
      .update(record)
      .eq("id", data.id));
  } else {
    const res = await supabase
      .from("menu_items")
      .insert(record)
      .select("id")
      .single();
    error = res.error;
    resourceId = res.data?.id || null;
  }

  if (error) {
    logServerError("featured.save", error, { resourceId });
    return { ok: false, error: "Could not save featured beverage." };
  }

  await logAuditEvent({
    actorId: admin.user.id,
    action: data.id ? "featured_beverage.updated" : "featured_beverage.created",
    resourceType: "menu_item",
    resourceId,
    metadata: { name: data.name, price_lkr: data.price_lkr },
  });

  revalidateTag("menu", "max");
  revalidatePath("/");
  revalidatePath("/menu");
  revalidatePath("/admin/featured");
  revalidatePath("/admin/dashboard");
  return { ok: true };
}

export async function deleteFeaturedBeverage(id) {
  const admin = await requirePermission(PERMISSIONS.MANAGE_MENU);
  if (!isValidUuid(id)) {
    return { ok: false, error: "Invalid beverage ID." };
  }

  const supabase = await createClient();
  // Look up the owned Cloudinary public_id server-side instead of trusting client input
  const { data: existing } = await supabase
    .from("menu_items")
    .select("image_public_id")
    .eq("id", id)
    .single();

  const { error } = await supabase.from("menu_items").delete().eq("id", id);

  if (error) {
    logServerError("featured.delete", error, { itemId: id });
    return { ok: false, error: "Could not delete beverage." };
  }

  if (existing?.image_public_id) {
    await deleteCloudinaryImage(existing.image_public_id).catch((err) =>
      logServerError("featured.deleteCloudinary", err, { itemId: id })
    );
  }

  await logAuditEvent({
    actorId: admin.user.id,
    action: "featured_beverage.deleted",
    resourceType: "menu_item",
    resourceId: id,
  });

  revalidateTag("menu", "max");
  revalidatePath("/");
  revalidatePath("/menu");
  revalidatePath("/admin/featured");
  revalidatePath("/admin/dashboard");
  return { ok: true };
}
