"use client";

import { useRef, useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/shadcn/button";

export type UploadedMedia = {
  publicId: string;
  secureUrl: string;
  width: number;
  height: number;
};

type ImageUploadButtonProps = {
  scope?: "products" | "offers" | "brand";
  slug?: string;
  label?: string;
  disabled?: boolean;
  onUploaded: (media: UploadedMedia) => void;
};

export function ImageUploadButton({
  scope = "products",
  slug,
  label = "Upload image",
  disabled = false,
  onUploaded,
}: ImageUploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("scope", scope);
      if (slug) {
        formData.append("slug", slug);
      }

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json()) as UploadedMedia & {
        error?: string;
      };

      if (!response.ok) {
        toast.error("Upload failed", {
          description: payload.error ?? "Unable to upload image.",
        });
        return;
      }

      toast.success("Image uploaded to Cloudinary");
      onUploaded(payload);
    } catch {
      toast.error("Upload failed", {
        description: "Network error while uploading image.",
      });
    } finally {
      setUploading(false);
    }
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={handleFileChange}
        className="sr-only"
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={disabled || uploading}
        onClick={() => inputRef.current?.click()}
      >
        {uploading ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Uploading…
          </>
        ) : (
          <>
            <Upload className="size-4" aria-hidden="true" />
            {label}
          </>
        )}
      </Button>
    </>
  );
}
