"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, Loader2, X } from "lucide-react";

export default function ImageUploader({
  folder = "gallery",
  value = "",
  onUpload,
  onUploadMultiple,
  onClear,
  label = "Upload Image (Cloudinary)",
  multiple = false,
  maxFiles = 1,
}) {
  const [uploading, setUploading] = useState(false);
  const [progressText, setProgressText] = useState("");
  const [error, setError] = useState("");

  async function uploadSingleFile(file) {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);

    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `Failed to upload ${file.name}.`);
    }
    return { url: data.url, publicId: data.publicId };
  }

  async function handleFileChange(e) {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length === 0) return;

    setError("");
    setUploading(true);

    try {
      if (!multiple) {
        setProgressText("Uploading...");
        const uploaded = await uploadSingleFile(selectedFiles[0]);
        onUpload?.(uploaded);
      } else {
        const limit = Math.max(1, Number(maxFiles) || 1);
        const filesToUpload = selectedFiles.slice(0, limit);
        const skippedCount = selectedFiles.length - filesToUpload.length;

        const uploadedResults = [];
        const failedNames = [];

        for (let i = 0; i < filesToUpload.length; i += 1) {
          setProgressText(`Uploading ${i + 1} of ${filesToUpload.length}...`);
          try {
            const uploaded = await uploadSingleFile(filesToUpload[i]);
            uploadedResults.push(uploaded);
            if (!onUploadMultiple) {
              onUpload?.(uploaded);
            }
          } catch {
            failedNames.push(filesToUpload[i].name);
          }
        }

        if (onUploadMultiple && uploadedResults.length > 0) {
          onUploadMultiple(uploadedResults);
        }

        const warnings = [];
        if (skippedCount > 0) {
          warnings.push(
            `Only ${limit} slot${limit === 1 ? "" : "s"} remaining — ${skippedCount} extra file${skippedCount === 1 ? " was" : "s were"} skipped.`
          );
        }
        if (failedNames.length > 0) {
          warnings.push(`Could not upload: ${failedNames.join(", ")}`);
        }
        if (warnings.length > 0) {
          setError(warnings.join(" "));
        }
      }
    } catch (err) {
      setError(err.message || "Could not upload image.");
    } finally {
      setUploading(false);
      setProgressText("");
      e.target.value = "";
    }
  }

  return (
    <div className="space-y-2.5">
      <label className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-brown/80">
        {label}
      </label>

      {!multiple && value ? (
        <div className="relative aspect-[16/9] w-full max-w-sm overflow-hidden rounded-xl border border-brown/15 bg-cream">
          <Image src={value} alt="Uploaded preview" fill className="object-cover" />
          {onClear && (
            <button
              type="button"
              onClick={onClear}
              aria-label="Remove image"
              className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-brown/85 text-cream hover:bg-terracotta cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex items-center gap-2 rounded-full border border-brown/25 bg-cream px-4 py-2 font-sans text-xs font-medium text-brown hover:border-primary hover:text-primary transition-colors cursor-pointer">
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Upload className="h-3.5 w-3.5" />
          )}
          {uploading
            ? progressText || "Uploading..."
            : multiple
              ? `Choose Photos (up to ${maxFiles})`
              : value
                ? "Replace Image"
                : "Choose Image"}
          <input
            type="file"
            multiple={multiple}
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
        <span className="font-sans text-[11px] text-brown/60">
          Folder: <code>the-third-place/{folder}</code> · Max 10MB each (JPG, PNG, WebP, AVIF)
        </span>
      </div>

      {error && <p className="font-sans text-xs text-terracotta">{error}</p>}
    </div>
  );
}
