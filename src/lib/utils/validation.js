import { z } from "zod";

const isHttpsUrl = (value) => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};

const optionalHttpsUrl = z
  .string()
  .trim()
  .refine((v) => !v || isHttpsUrl(v), "Must be a valid https:// URL.")
  .optional()
  .or(z.literal(""));

const optionalImageUrl = z
  .string()
  .trim()
  .refine((v) => !v || isHttpsUrl(v), "Must be a valid https:// image URL.")
  .optional()
  .or(z.literal(""));

const requiredImageUrl = z
  .string()
  .trim()
  .refine(isHttpsUrl, "Must be a valid https:// image URL.");

const PHONE_REGEX = /^[+\d\s().-]{6,25}$/;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(25)
    .refine(
      (v) => !v || PHONE_REGEX.test(v),
      "Please enter a valid phone number."
    )
    .optional()
    .or(z.literal("")),
  topic: z.string().trim().min(2).max(80),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few more details (at least 10 characters).")
    .max(2000),
  event_date: z.string().trim().max(40).optional().or(z.literal("")),
  guest_count: z.string().trim().max(40).optional().or(z.literal("")),
  website: z.string().max(0).optional().or(z.literal("")), // Honeypot spam trap
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid admin email.").max(160),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password is too long."),
});

export const resetPasswordSchema = z
  .object({
    currentPassword: z.string().max(128).optional().or(z.literal("")),
    password: z
      .string()
      .min(10, "Password must be at least 10 characters.")
      .max(128, "Password is too long.")
      .refine(
        (v) => /[A-Za-z]/.test(v) && /\d/.test(v),
        "Password must include at least one letter and one number."
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const menuItemSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  category_id: z.string().uuid("Please select a category."),
  name: z.string().trim().min(2, "Product name is required.").max(140),
  description: z.string().trim().max(600).optional().or(z.literal("")),
  price_lkr: z.coerce.number().int().min(0, "Price must be 0 or greater."),
  image_url: optionalImageUrl,
  image_public_id: z.string().trim().optional().or(z.literal("")),
  tag: z.string().trim().max(40).optional().or(z.literal("")),
  is_available: z.boolean().default(true),
  is_featured: z.boolean().default(false),
  display_order: z.coerce.number().int().default(0),
});

export const menuCategorySchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  name: z.string().trim().min(2, "Category name is required.").max(80),
  description: z.string().trim().max(240).optional().or(z.literal("")),
  display_order: z.coerce.number().int().default(0),
  is_active: z.boolean().default(true),
});

export const eventSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  title: z.string().trim().min(3, "Event title is required.").max(160),
  summary: z.string().trim().max(400).optional().or(z.literal("")),
  description: z.string().trim().max(4000).optional().or(z.literal("")),
  category: z.string().trim().min(2).max(60).default("Community"),
  event_date: z.string().trim().min(8, "Please select an event date."),
  end_date: z.string().trim().optional().or(z.literal("")),
  start_time: z.string().trim().max(40).optional().or(z.literal("")),
  end_time: z.string().trim().max(40).optional().or(z.literal("")),
  location: z
    .string()
    .trim()
    .min(3)
    .max(200)
    .default("The Third Place, Bay X, TRACE Expert City, Colombo 10"),
  poster_url: optionalImageUrl,
  poster_public_id: z.string().trim().optional().or(z.literal("")),
  hero_photos: z
    .array(requiredImageUrl)
    .max(3, "You can upload up to 3 hero banner photos.")
    .optional()
    .default([]),
  photos: z
    .array(requiredImageUrl)
    .max(10, "You can upload up to 10 gallery photos.")
    .optional()
    .default([]),
  registration_url: optionalHttpsUrl,
  capacity_label: z.string().trim().max(60).optional().or(z.literal("")),
  status: z.enum(["draft", "published", "completed", "cancelled"]).default("published"),
  is_published: z.boolean().default(true),
  is_featured: z.boolean().default(false),
});

export const gallerySchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  title: z.string().trim().min(2, "Image title is required.").max(140),
  alt_text: z.string().trim().min(4, "Alt text is required for accessibility.").max(240),
  category: z.enum(["Coffee", "Food", "Interior", "Community", "Events", "Lifestyle"]),
  image_url: requiredImageUrl,
  image_public_id: z.string().trim().optional().or(z.literal("")),
  display_order: z.coerce.number().int().default(0),
  is_published: z.boolean().default(true),
});

export const pageContentSchema = z.object({
  slug: z.enum(["home", "story", "space", "community"]),
  title: z.string().trim().min(2).max(200),
  subtitle: z.string().trim().max(400).optional().or(z.literal("")),
  body: z.string().trim().max(6000).optional().or(z.literal("")),
  promo_banner: z.string().trim().max(180).optional().or(z.literal("")),
  hero_image_url: optionalImageUrl,
  hero_image_public_id: z.string().trim().optional().or(z.literal("")),
});

export const siteSettingsSchema = z.object({
  site_name: z.string().trim().min(2).max(120),
  tagline: z.string().trim().min(2).max(180),
  phone: z.string().trim().min(6).max(40),
  whatsapp_number: z.string().trim().min(6).max(30),
  email: z.string().trim().email().optional().or(z.literal("")),
  address: z.string().trim().min(5).max(240),
  google_maps_embed_url: optionalHttpsUrl,
  opening_hours_json: z.string().optional(),
  instagram_url: optionalHttpsUrl,
  facebook_url: optionalHttpsUrl,
  tiktok_url: optionalHttpsUrl,
  seo_title: z.string().trim().max(180).optional().or(z.literal("")),
  seo_description: z.string().trim().max(320).optional().or(z.literal("")),
});

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function formatLKR(amount) {
  const num = Number(amount || 0);
  return `LKR ${num.toLocaleString("en-LK")}`;
}
