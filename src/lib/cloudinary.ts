import "server-only";

import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";

import {
  hasValidImageMagicBytes,
  isManagedCloudinaryPublicId,
} from "@/lib/cloudinary-validation";
import { getCloudinaryConfig } from "@/lib/env";

export { hasValidImageMagicBytes, isManagedCloudinaryPublicId };

export type CloudinaryImage = {
  publicId: string;
  secureUrl: string;
  width: number;
  height: number;
};

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

let configured = false;

function configure() {
  const config = getCloudinaryConfig();

  if (!config) {
    throw new Error(
      "Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to .env.local.",
    );
  }

  if (!configured) {
    cloudinary.config({
      cloud_name: config.cloudName,
      api_key: config.apiKey,
      api_secret: config.apiSecret,
      secure: true,
    });
    configured = true;
  }

  return config;
}

/**
 * Upload a verified image from an authenticated Server Action or Route Handler.
 * Capped at 1600 × 2000 px and stored in the configured Cloudinary folder.
 */
export async function uploadProductImage(
  file: File,
  options: { productSlug?: string; scope?: "products" | "offers" | "brand" } = {},
): Promise<CloudinaryImage> {
  const config = configure();

  if (!ACCEPTED_IMAGE_TYPES.has(file.type)) {
    throw new Error("Upload a JPEG, PNG, WebP or AVIF image.");
  }

  if (file.size <= 0 || file.size > MAX_IMAGE_BYTES) {
    throw new Error("Images must be 10 MB or smaller.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (!hasValidImageMagicBytes(buffer, file.type)) {
    throw new Error("File contents do not match the declared image format.");
  }

  const safeSlug = options.productSlug?.replace(/[^a-z0-9-_]/gi, "") ?? "";
  const baseFolder =
    options.scope === "offers"
      ? "omayurveda/offers"
      : options.scope === "brand"
        ? "omayurveda/brand"
        : config.folder;
  const folder = safeSlug ? `${baseFolder}/${safeSlug}` : baseFolder;

  const result = await new Promise<UploadApiResponse>((resolve, reject) => {
    const upload = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        unique_filename: true,
        overwrite: false,
        transformation: [{ width: 1600, height: 2000, crop: "limit" }],
      },
      (error, response) => {
        if (error || !response) {
          reject(error ?? new Error("Cloudinary did not return an upload."));
          return;
        }
        resolve(response);
      },
    );

    upload.end(buffer);
  });

  return {
    publicId: result.public_id,
    secureUrl: result.secure_url,
    width: result.width,
    height: result.height,
  };
}

/** Delete a previously uploaded image. Only call after the admin check. */
export async function deleteProductImage(publicId: string): Promise<void> {
  const config = configure();
  if (!isManagedCloudinaryPublicId(publicId, config.folder)) {
    throw new Error("Refusing to delete an unmanaged Cloudinary asset.");
  }
  await cloudinary.uploader.destroy(publicId, { invalidate: true });
}
