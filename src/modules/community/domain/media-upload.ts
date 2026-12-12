export const MAX_DEMO_IMAGE_BYTES = 2 * 1024 * 1024;
export const DEMO_IMAGE_MIME_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"] as const;
export type ImageUploadValidation =
  | { ok: true }
  | { ok: false; error: "invalid_file_size" | "file_too_large" | "unsupported_image_type" };

export function validateDemoImageUpload(file: { size: number; type: string }): ImageUploadValidation {
  if (!Number.isFinite(file.size) || file.size <= 0) return { ok: false, error: "invalid_file_size" };
  if (file.size > MAX_DEMO_IMAGE_BYTES) return { ok: false, error: "file_too_large" };
  if (!(DEMO_IMAGE_MIME_TYPES as readonly string[]).includes(file.type)) return { ok: false, error: "unsupported_image_type" };
  return { ok: true };
}
