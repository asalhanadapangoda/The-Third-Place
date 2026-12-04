import AdminShell from "@/components/admin/AdminShell";
import FeaturedBeveragesManager from "@/components/admin/FeaturedBeveragesManager";
import { requireAdmin } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Featured Beverages",
};

export default async function AdminFeaturedPage() {
  const admin = await requireAdmin();
  const supabase = await createClient();

  const [{ data: categories }, { data: items }] = await Promise.all([
    supabase
      .from("menu_categories")
      .select("*")
      .order("display_order", { ascending: true }),
    supabase
      .from("menu_items")
      .select("*, menu_categories(name, slug)")
      .eq("is_featured", true)
      .order("display_order", { ascending: true }),
  ]);

  const normalizedItems = (items || []).map((item) => ({
    ...item,
    category_name: item.menu_categories?.name || "Beverage",
  }));

  return (
    <AdminShell admin={admin} title="Homepage Featured Beverages">
      <FeaturedBeveragesManager
        categories={categories || []}
        items={normalizedItems}
      />
    </AdminShell>
  );
}
