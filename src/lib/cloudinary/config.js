import { v2 as cloudinary } from "cloudinary";

export const CLOUDINARY_FOLDERS = [
  "branding",
  "coffee",
  "beverages",
  "food",
  "cafe-interior",
  "events",
  "community",
  "gallery",
];

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB (fits within Vercel's 4.5 MB limit)

export function isCloudinaryConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

export function getCloudinary() {
  if (!isCloudinaryConfigured()) {
    throw new Error("Cloudinary environment variables are not configured.");
  }

  cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  return cloudinary;
}

/**
 * Generates server-side signed upload parameters without exposing API secrets.
 */
export function generateSignedUploadParams(folder = "gallery") {
  const safeFolder = CLOUDINARY_FOLDERS.includes(folder) ? folder : "gallery";
  const cld = getCloudinary();
  const timestamp = Math.round(Date.now() / 1000);
  const fullFolder = `the-third-place/${safeFolder}`;

  const signature = cld.utils.api_sign_request(
    { timestamp, folder: fullFolder },
    process.env.CLOUDINARY_API_SECRET
  );

  return {
    timestamp,
    signature,
    folder: fullFolder,
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
  };
}

/**
 * Server-side upload to organized `the-third-place/<folder>` directory.
 */
export async function uploadImageBuffer(buffer, folder = "gallery") {
  const safeFolder = CLOUDINARY_FOLDERS.includes(folder) ? folder : "gallery";
  const cld = getCloudinary();

  return new Promise((resolve, reject) => {
    const stream = cld.uploader.upload_stream(
      {
        folder: `the-third-place/${safeFolder}`,
        resource_type: "image",
        allowed_formats: ["jpg", "jpeg", "png", "webp", "avif"],
        transformation: [{ quality: "auto", fetch_format: "auto" }],
      },
      (error, result) => {
        if (error) return reject(error);
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          width: result.width,
          height: result.height,
        });
      }
    );
    stream.end(buffer);
  });
}

const OWNED_PUBLIC_ID_REGEX = /^the-third-place\/[a-z0-9/_-]+$/i;

/**
 * Safely extracts an owned `the-third-place/...` Cloudinary public_id from a
 * `res.cloudinary.com` delivery URL, or returns null for external/non-owned URLs.
 */
export function extractCloudinaryPublicId(url) {
  if (!url || typeof url !== "string") return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "res.cloudinary.com") return null;

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    if (cloudName && !parsed.pathname.startsWith(`/${cloudName}/image/upload/`)) {
      return null;
    }

    const idx = parsed.pathname.indexOf("/the-third-place/");
    if (idx === -1) return null;

    const withExt = parsed.pathname.slice(idx + 1); // "the-third-place/..."
    const withoutExt = withExt.replace(/\.[a-z0-9]{2,5}$/i, "");
    if (
      withoutExt.length > 200 ||
      withoutExt.includes("..") ||
      !OWNED_PUBLIC_ID_REGEX.test(withoutExt)
    ) {
      return null;
    }

    return withoutExt;
  } catch {
    return null;
  }
}

export async function deleteCloudinaryImage(publicId) {
  if (
    !publicId ||
    typeof publicId !== "string" ||
    publicId.includes("..") ||
    !OWNED_PUBLIC_ID_REGEX.test(publicId) ||
    !isCloudinaryConfigured()
  ) {
    return null;
  }
  const cld = getCloudinary();
  return cld.uploader.destroy(publicId, { resource_type: "image" });
}
