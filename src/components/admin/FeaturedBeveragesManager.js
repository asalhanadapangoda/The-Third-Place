"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Plus, Trash2, Edit2 } from "lucide-react";
import Button from "@/components/ui/Button";
import ImageUploader from "@/components/admin/ImageUploader";
import {
  saveFeaturedBeverage,
  deleteFeaturedBeverage,
} from "@/actions/featured";
import { formatLKR } from "@/lib/utils/validation";

export default function FeaturedBeveragesManager({
  categories = [],
  items = [],
}) {
  const router = useRouter();
  const featuredItems = items.filter((item) => item.is_featured);

  const emptyForm = {
    id: "",
    category_id: categories[0]?.id || "",
    name: "",
    description: "",
    price_lkr: "",
    image_url: "",
    image_public_id: "",
    tag: "",
    display_order: featuredItems.length + 1,
  };

  const [form, setForm] = useState(emptyForm);
  const [statusMsg, setStatusMsg] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setStatusMsg("");
    const res = await saveFeaturedBeverage(form);
    setSaving(false);

    if (res.ok) {
      setStatusMsg(
        form.id ? "Featured beverage updated." : "Featured beverage added."
      );
      setForm({
        ...emptyForm,
        display_order: featuredItems.length + (form.id ? 1 : 2),
      });
      router.refresh();
    } else {
      setStatusMsg(res.error || "Could not save featured beverage.");
    }
  }

  return (
    <div className="space-y-10">
      <div className="rounded-2xl bg-primary/8 border border-primary/20 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-sans text-sm font-semibold text-primary">
            Homepage Featured Beverages ({Math.min(featuredItems.length, 6)} / 6
            slots)
          </p>
          <p className="font-sans text-xs text-brown/75 mt-0.5">
            The first 6 items below appear in the &ldquo;Sip — Featured Menu&rdquo;
            section on your homepage.
          </p>
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-xl bg-primary/10 border border-primary/25 px-4 py-3 font-sans text-sm text-primary">
          {statusMsg}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-surface border border-brown/12 p-6 space-y-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-brown">
            {form.id ? "Edit Featured Beverage" : "Add Featured Beverage"}
          </h2>
          {form.id && (
            <button
              type="button"
              onClick={() => setForm(emptyForm)}
              className="font-sans text-xs text-terracotta underline cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
              Beverage Name *
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Signature Flat White"
              className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
              Category *
            </label>
            <select
              required
              value={form.category_id}
              onChange={(e) =>
                setForm({ ...form, category_id: e.target.value })
              }
              className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
              Price (LKR) *
            </label>
            <input
              type="number"
              min="0"
              required
              value={form.price_lkr}
              onChange={(e) => setForm({ ...form, price_lkr: e.target.value })}
              placeholder="750"
              className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
              Badge Tag (optional)
            </label>
            <input
              value={form.tag}
              onChange={(e) => setForm({ ...form, tag: e.target.value })}
              placeholder="House Favorite, Bestseller..."
              className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
              Display Order (1–6)
            </label>
            <input
              type="number"
              min="1"
              value={form.display_order}
              onChange={(e) =>
                setForm({ ...form, display_order: e.target.value })
              }
              className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
              Or Paste Image URL (optional)
            </label>
            <input
              type="url"
              value={form.image_url}
              onChange={(e) =>
                setForm({
                  ...form,
                  image_url: e.target.value,
                  image_public_id: "",
                })
              }
              placeholder="https://..."
              className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
            Short Description
          </label>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Velvety microfoam folded over a double ristretto..."
            className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
          />
        </div>

        <ImageUploader
          folder="coffee"
          label="Beverage Photo (Cloudinary)"
          value={form.image_url}
          onUpload={({ url, publicId }) =>
            setForm({ ...form, image_url: url, image_public_id: publicId })
          }
          onClear={() =>
            setForm({ ...form, image_url: "", image_public_id: "" })
          }
        />

        <Button type="submit" variant="primary" disabled={saving}>
          <Plus className="h-4 w-4" />
          {saving
            ? "Saving..."
            : form.id
            ? "Update Featured Beverage"
            : "Add Featured Beverage"}
        </Button>
      </form>

      <div className="rounded-2xl bg-surface border border-brown/12 overflow-hidden">
        <div className="p-5 border-b border-brown/12">
          <h2 className="font-display text-2xl font-semibold text-brown">
            Featured Beverages ({featuredItems.length})
          </h2>
        </div>

        {featuredItems.length === 0 ? (
          <div className="p-8 text-center font-sans text-sm text-brown/70">
            No featured beverages added yet. Add up to 6 beverages above to
            display them on the homepage.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-sm">
              <thead className="bg-cream/80 text-xs uppercase tracking-wider text-brown/70">
                <tr>
                  <th className="px-5 py-3">Beverage</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Price</th>
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brown/10">
                {featuredItems.map((item) => (
                  <tr key={item.id}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {item.image_url && (
                          <div className="relative h-10 w-10 rounded-lg overflow-hidden shrink-0 border border-brown/12">
                            <Image
                              src={item.image_url}
                              alt={item.name}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-brown">{item.name}</p>
                          {item.tag && (
                            <p className="text-xs text-terracotta">
                              {item.tag}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-brown/75">
                      {item.category_name}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-primary">
                      {formatLKR(item.price_lkr)}
                    </td>
                    <td className="px-5 py-3.5 text-brown/75">
                      #{item.display_order}
                    </td>
                    <td className="px-5 py-3.5 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            id: item.id,
                            category_id: item.category_id,
                            name: item.name,
                            description: item.description || "",
                            price_lkr: item.price_lkr,
                            image_url: item.image_url || "",
                            image_public_id: item.image_public_id || "",
                            tag: item.tag || "",
                            display_order: item.display_order || 1,
                          })
                        }
                        className="inline-flex p-1.5 rounded-lg text-primary hover:bg-primary/10 cursor-pointer"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          const res = await deleteFeaturedBeverage(
                            item.id,
                            item.image_public_id
                          );
                          if (res.ok) {
                            setStatusMsg("Featured beverage removed.");
                            router.refresh();
                          } else {
                            setStatusMsg(
                              res.error || "Could not delete beverage."
                            );
                          }
                        }}
                        className="inline-flex p-1.5 rounded-lg text-terracotta hover:bg-terracotta/10 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
