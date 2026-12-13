// The Collection Gallery (the /other/images/ page) — one list, in page order.
//
// Normally edited with Images Manager
// (Claude_BacklogWebsite/tools/images-manager), which strips location and
// camera data from new photos, adds them here, and sets the order. It only
// rewrites the list between `export const collectionPhotos ... = [` and `];`;
// everything else in this file is left alone. Hand edits still work.
//
// Where a photo lives, by how its `file` is written:
//   - "name.jpg"              an original on WordPress (wp-content/uploads/2026/04)
//   - "https://..."           any other full link
//   - "/images/collection/…"  a cleaned copy stored in this repo (public/)
// WordPress photos are linked unchanged: nothing is resized or re-encoded
// (Andy, 2026-12-10: "we shouldn't just copy things and degrade things").
// Photos stored here have only had their metadata removed; the image data is
// byte-for-byte the camera's.
//
// L(...) = landscape (default 4000x3000), P(...) = portrait (3000x4000).
// `w`/`h` are the photo's pixel size (only used to lay the grid out without
// jumps while images load). `caption` is optional and shows in the full-size
// viewer. `hero: true` puts a photo in the rotating banner at the top — pick
// landscape photos at full resolution for that.
import { withBase } from "./site";

const BASE = "https://deathbybacklog.com/wp-content/uploads/2026/04/";

export interface CollectionPhoto {
  file: string;
  w: number;
  h: number;
  caption?: string;
  hero?: boolean;
}

const L = (file: string, extra: Partial<CollectionPhoto> = {}): CollectionPhoto => ({ file, w: 4000, h: 3000, ...extra });
const P = (file: string, extra: Partial<CollectionPhoto> = {}): CollectionPhoto => ({ file, w: 3000, h: 4000, ...extra });

// Same order as the old WordPress Images page.
export const collectionPhotos: CollectionPhoto[] = [
  L("20251019_125559.png"),
  L("20251019_125507.jpg", { hero: true }),
  L("20251019_125434.jpg"),
  L("20251019_125644.jpg"),
  L("20251019_125630-1024x768.jpg", { w: 1024, h: 768 }),
  L("20251019_125534-1024x768.jpg", { w: 1024, h: 768 }),
  L("20251019_125523.jpg"),
  P("20251019_134911.jpg"),
  L("20251019_125503.jpg"),
  L("20251019_125614.jpg"),
  L("20251019_125607-scaled.jpg", { w: 1024, h: 768 }),
  L("20251019_125424.jpg"),
  L("20251019_125456.jpg"),
  L("20251019_125450.jpg", { hero: true }),
  L("20251019_134745.jpg", { hero: true }),
  P("20251019_134904.jpg"),
  P("20251019_134601.jpg"),
  L("20251019_134852.jpg"),
  L("20251019_134935.jpg"),
  L("20251019_134835.jpg"),
  L("20251019_134733.jpg"),
  L("20251019_125634.jpg", { hero: true }),
  P("20251019_134649.jpg"),
  L("20251019_135003.jpg"),
  L("20251019_134956.jpg", { hero: true }),
  P("20251019_134655.jpg"),
  L("20251019_135013.jpg"),
  L("20251019_125353.jpg"),
  P("20251019_134711.jpg"),
  L("20251019_134634.jpg"),
  L("/images/collection/photo-001.jpg"),
  L("/images/collection/photo-002.jpg"),
  L("/images/collection/photo-003.jpg"),
  L("/images/collection/photo-004.jpg"),
  L("/images/collection/photo-005.jpg"),
  L("/images/collection/photo-006.jpg"),
  L("/images/collection/photo-007.jpg"),
  P("/images/collection/photo-008.jpg"),
  P("/images/collection/photo-009.jpg"),
  P("/images/collection/photo-010.jpg"),
  P("/images/collection/photo-011.jpg"),
  P("/images/collection/photo-012.jpg"),
  L("/images/collection/photo-013.jpg"),
  L("/images/collection/photo-014.jpg"),
  L("/images/collection/photo-015.jpg"),
  L("/images/collection/photo-016.jpg"),
  L("/images/collection/photo-017.jpg"),
  L("/images/collection/photo-018.jpg"),
  L("/images/collection/photo-019.jpg"),
  L("/images/collection/photo-020.jpg"),
];

// A bare file name lives in the 2026/04 uploads folder; a photo uploaded
// elsewhere can be listed by its full https:// link; a path starting with "/"
// is a file under this repo's public/ folder.
export function photoUrl(p: CollectionPhoto): string {
  if (/^https?:\/\//.test(p.file)) return p.file;
  if (p.file.startsWith("/")) return withBase(p.file);
  return BASE + p.file;
}
