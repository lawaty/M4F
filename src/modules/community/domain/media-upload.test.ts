import { describe, expect, it } from "vitest";
import { MAX_DEMO_IMAGE_BYTES, validateDemoImageUpload } from "./media-upload";

describe("bounded demo image upload validation", () => {
  it("accepts supported raster image types within the size limit", () => {
    for (const type of ["image/png", "image/jpeg", "image/webp", "image/gif"]) {
      expect(validateDemoImageUpload({ size: 1024, type })).toEqual({ ok: true });
    }
    expect(validateDemoImageUpload({ size: MAX_DEMO_IMAGE_BYTES, type: "image/png" })).toEqual({ ok: true });
  });
  it("rejects empty or invalid file sizes", () => {
    expect(validateDemoImageUpload({ size: 0, type: "image/png" })).toEqual({ ok: false, error: "invalid_file_size" });
    expect(validateDemoImageUpload({ size: Number.NaN, type: "image/png" })).toEqual({ ok: false, error: "invalid_file_size" });
  });
  it("rejects oversized and unsupported files", () => {
    expect(validateDemoImageUpload({ size: MAX_DEMO_IMAGE_BYTES + 1, type: "image/png" })).toEqual({ ok: false, error: "file_too_large" });
    expect(validateDemoImageUpload({ size: 1024, type: "image/svg+xml" })).toEqual({ ok: false, error: "unsupported_image_type" });
    expect(validateDemoImageUpload({ size: 1024, type: "application/pdf" })).toEqual({ ok: false, error: "unsupported_image_type" });
  });
});
