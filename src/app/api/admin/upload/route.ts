import { NextResponse, type NextRequest } from "next/server";

import { logAdminActivity } from "@/lib/audit";
import { getAdminSession } from "@/lib/auth/admin";
import {
  deleteProductImage,
  isManagedCloudinaryPublicId,
  uploadProductImage,
} from "@/lib/cloudinary";
import { getCloudinaryConfig, isCloudinaryConfigured } from "@/lib/env";
import { isTrustedOrigin } from "@/lib/security";

export async function POST(request: NextRequest) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json(
      { error: "Request origin is not permitted." },
      { status: 403 },
    );
  }

  const session = await getAdminSession();
  if (session.status !== "authenticated") {
    return NextResponse.json(
      { error: "Administrator authentication required." },
      { status: 401 },
    );
  }

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      {
        error:
          "Cloudinary image storage is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.",
      },
      { status: 503 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Expected multipart form data." },
      { status: 400 },
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Choose an image file to upload." },
      { status: 400 },
    );
  }

  const rawScope = formData.get("scope");
  const scope =
    rawScope === "offers" || rawScope === "brand" ? rawScope : "products";
  const rawSlug = formData.get("slug");
  const productSlug = typeof rawSlug === "string" ? rawSlug.trim() : undefined;

  try {
    const uploaded = await uploadProductImage(file, { productSlug, scope });
    await logAdminActivity({
      actorId: session.user.id,
      action: "media.upload",
      entityType: scope,
      entityId: uploaded.publicId,
      metadata: {
        secureUrl: uploaded.secureUrl,
        width: uploaded.width,
        height: uploaded.height,
      },
    });
    return NextResponse.json(uploaded, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Image upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json(
      { error: "Request origin is not permitted." },
      { status: 403 },
    );
  }

  const session = await getAdminSession();
  if (session.status !== "authenticated") {
    return NextResponse.json(
      { error: "Administrator authentication required." },
      { status: 401 },
    );
  }

  const cloudinaryConfig = getCloudinaryConfig();
  if (!cloudinaryConfig) {
    return NextResponse.json(
      { error: "Cloudinary is not configured." },
      { status: 503 },
    );
  }

  let body: { publicId?: string };
  try {
    body = (await request.json()) as { publicId?: string };
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const publicId = body.publicId?.trim();
  if (
    !publicId ||
    !isManagedCloudinaryPublicId(publicId, cloudinaryConfig.folder)
  ) {
    return NextResponse.json(
      { error: "A valid Cloudinary publicId within this site's folders is required." },
      { status: 400 },
    );
  }

  try {
    await deleteProductImage(publicId);
    await logAdminActivity({
      actorId: session.user.id,
      action: "media.delete",
      entityType: "cloudinary",
      entityId: publicId,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete image.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
