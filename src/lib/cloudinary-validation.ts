const VALID_AVIF_BRANDS = new Set(["avif", "avis", "mif1", "msf1"]);
const MANAGED_PUBLIC_ID_PATTERN = /^[a-zA-Z0-9/_-]+$/;

export function isManagedCloudinaryPublicId(
  publicId: string,
  configuredFolder = "omayurveda/products",
): boolean {
  const trimmed = publicId.trim();
  if (
    !trimmed ||
    trimmed.includes("..") ||
    trimmed.startsWith("/") ||
    trimmed.endsWith("/") ||
    trimmed.includes("//") ||
    !MANAGED_PUBLIC_ID_PATTERN.test(trimmed)
  ) {
    return false;
  }

  const normalizedConfigFolder = configuredFolder.replace(/^\/+|\/+$/g, "");
  const allowedPrefixes = new Set([
    `${normalizedConfigFolder}/`,
    "omayurveda/products/",
    "omayurveda/offers/",
    "omayurveda/brand/",
  ]);

  return [...allowedPrefixes].some((prefix) => trimmed.startsWith(prefix));
}

export function hasValidImageMagicBytes(
  buffer: Buffer,
  mimeType: string,
): boolean {
  if (buffer.length < 12) return false;
  if (mimeType === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === "image/webp") {
    return (
      buffer.toString("ascii", 0, 4) === "RIFF" &&
      buffer.toString("ascii", 8, 12) === "WEBP"
    );
  }
  if (mimeType === "image/avif") {
    return (
      buffer.toString("ascii", 4, 8) === "ftyp" &&
      VALID_AVIF_BRANDS.has(buffer.toString("ascii", 8, 12))
    );
  }
  return false;
}
