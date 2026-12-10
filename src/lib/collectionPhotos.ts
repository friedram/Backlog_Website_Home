// The Collection Gallery (the /other/images/ page) — one hand-edited list.
//
// Every photo links to its existing WordPress media URL, unchanged: nothing
// is copied, resized, or re-encoded here, so the full-size link is exactly
// the same image the old Images page linked to. (Andy, 2026-12-10: "we
// shouldn't just copy things and degrade things".)
//
// To add a photo: upload it in WordPress as usual, then add one line below
// with its file name (L("name.jpg") for landscape, P("name.jpg") for portrait). `w`/`h` are the photo's pixel size (only used to lay the
// grid out without jumps while images load; 4000x3000 landscape or 3000x4000
// portrait are the usual values). `caption` is optional and shows in the
// full-size viewer. `hero: true` puts a photo in the rotating banner at the
// top — pick landscape photos at full resolution for that.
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
];

// A bare file name lives in the 2026/04 uploads folder; a photo uploaded
// elsewhere can be listed by its full https:// link instead.
export function photoUrl(p: CollectionPhoto): string {
  return /^https?:\/\//.test(p.file) ? p.file : BASE + p.file;
}
