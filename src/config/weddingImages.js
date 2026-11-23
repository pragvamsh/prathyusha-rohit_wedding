/**
 * ============================================================
 *  WEDDING IMAGES CONFIGURATION
 *  Prathyusha ❤️ Rohit Kumar — 3 December 2026
 * ============================================================
 *
 *  HOW TO REPLACE IMAGES
 *  ─────────────────────
 *  1. Place your photo inside:   public/images/<filename>.jpg
 *  2. Update the path below to:  "/images/<filename>.jpg"
 *  3. Save this file — the website updates automatically.
 *
 *  IMAGE FOLDER STRUCTURE
 *  ──────────────────────
 *  public/
 *  └── images/
 *      ├── hero-couple.jpg          ← heroCouple
 *      ├── bride-portrait.jpg       ← bridePortrait
 *      ├── groom-portrait.jpg       ← groomPortrait
 *      ├── haldi.jpg                ← haldiBackground
 *      ├── mehendhi_sangeet.jpg     ← mehendiSangeetBackground
 *      ├── couple-1.jpg … couple-5.jpg
 *      ├── bride-1.jpg, bride-2.jpg
 *      ├── groom-1.jpg, groom-2.jpg
 *      ├── bride-family.jpg, groom-family.jpg
 * ============================================================
 */

const weddingImages = {

  // ── HERO / MAIN SECTION ────────────────────────────────────
  heroCouple: "/images/hero-couple.jpg",

  // ── COUPLE INTRODUCTION ────────────────────────────────────
  bridePortrait: "/images/bride-portrait.jpg",
  groomPortrait: "/images/groom-portrait.jpg",

  // Rohit's ceremony photos
  rohitPellikodukuBackground: "/images/rohit-pellikoduku.jpg",
  rohitHaldiBackground:       null,   // drop rohit-haldi.jpg in public/images/ to activate

  // ── EVENTS — Hindu Wedding Ceremonies ─────────────────────
  // Mehendi & Sangeet (combined): local photo
  mehendiSangeetBackground: "/images/mehendhi_sangeet.jpg",

  // Haldi: local photo
  haldiBackground: "/images/haldi.jpg",

  // Wedding/Vivah: South Indian mandapam (Unsplash — no local file yet)
  weddingBackground: "https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=1200&q=80",

  // Reception: luxury banquet hall (Unsplash — no local file yet)
  receptionBackground: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80",

  // ── PHOTO GALLERY — all local files ───────────────────────
  coupleGallery1: "/images/couple-1.jpg",
  coupleGallery2: "/images/couple-2.jpg",
  coupleGallery3: "/images/couple-3.jpg",
  coupleGallery4: "/images/couple-4.jpg",
  coupleGallery5: "/images/couple-5.jpg",

  brideGallery1:  "/images/bride-1.jpg",
  brideGallery2:  "/images/bride-2.jpg",

  groomGallery1:  "/images/groom-1.jpg",
  groomGallery2:  "/images/groom-2.jpg",

  brideFamilyPhoto: "/images/bride-family.jpg",
  groomFamilyPhoto: "/images/groom-family.jpg",

  // Ceremony photos in gallery
  haldiGallery:          "/images/haldi.jpg",
  mehendiSangeetGallery: "/images/mehendhi_sangeet.jpg",

  // ── THANK YOU / FOOTER ─────────────────────────────────────
  thankYouBackground: "/images/hero-couple.jpg",
};

export default weddingImages;
