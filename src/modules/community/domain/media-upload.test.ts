import { describe, expect, it } from "vitest";
import { MAX_IMAGE_UPLOAD_BYTES, validateImageUpload } from "./media-upload";

describe("image upload validation", () => {
  it("accepts supported raster image types within the size limit", () => {
    for (const type of ["image/png", "image/jpeg", "image/webp", "image/gif"]) {
      expect(validateImageUpload({ size: 1024, type })).toEqual({ ok: true });
    }
    expect(validateImageUpload({ size: MAX_IMAGE_UPLOAD_BYTES, type: "image/png" })).toEqual({ ok: true });
  });
  it("rejects empty or invalid file sizes", () => {
    expect(validateImageUpload({ size: 0, type: "image/png" })).toEqual({ ok: false, error: "invalid_file_size" });
    expect(validateImageUpload({ size: Number.NaN, type: "image/png" })).toEqual({ ok: false, error: "invalid_file_size" });
  });
  it("rejects oversized and unsupported files", () => {
    expect(validateImageUpload({ size: MAX_IMAGE_UPLOAD_BYTES + 1, type: "image/png" })).toEqual({ ok: false, error: "file_too_large" });
    expect(validateImageUpload({ size: 1024, type: "image/svg+xml" })).toEqual({ ok: false, error: "unsupported_image_type" });
    expect(validateImageUpload({ size: 1024, type: "application/pdf" })).toEqual({ ok: false, error: "unsupported_image_type" });
  });
});
