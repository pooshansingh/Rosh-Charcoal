/*
 * ============================================================
 *  SITE IMAGES — change the website's pictures from this file
 * ============================================================
 *
 *  HOW TO CHANGE AN IMAGE
 *  1. Upload your photo to postimages.org (or imgbb.com) and copy the
 *     "Direct link". It should end in .jpg / .png / .webp. Open it in a
 *     new tab to check you see only the picture.
 *  2. Paste the link between the quotes "" below.
 *  3. Click "Commit changes". The site updates in a few minutes.
 *
 *  RULES
 *  - Every link must be inside quotes:  "https://..."
 *  - Put a comma at the end of each line, just like the lines around it.
 *  - Leave a gallery link as "" (empty) to keep the picture it has now.
 */

/* ------------------------------------------------------------
 *  GALLERY ARTWORKS
 *  main  = the picture on the Gallery card, Original Artworks page
 *          and homepage
 *  extra = more pictures shown on that artwork's own page
 *          (optional). Example:
 *          extra: ["https://link-1.jpg", "https://link-2.jpg"],
 *  hide  = true  -> the whole artwork (picture, name, everything) is
 *                   removed from the Gallery, homepage and the rest of
 *                   the site. Its page shows "not found".
 *          false -> the artwork shows as normal.
 * ------------------------------------------------------------ */
export const ARTWORK_IMAGES = {
  // The Quiet Hour
  "the-quiet-hour": {
    hide: false,
    main: "https://i.postimg.cc/Gm98qFYG/rosh-charcoal-bearded-man-framed.jpg",
    extra: [],
  },
  // Father, in Grey
  "father-in-grey": {
    hide: false,
    main: "https://i.postimg.cc/BQnXnTmp/rosh-charcoal-woman-in-hood-framed.jpg",
    extra: [],
  },
  // Study No. 7
  "study-no-7": {
    hide: false,
    main: "https://i.postimg.cc/tR24w19g/rosh-charcoal-woman-with-pipe-framed.jpg",
    extra: [],
  },
  // Unspoken
  "unspoken": {
    hide: false,
    main: "https://i.postimg.cc/Hk7WrBX0/rosh-charcoal-woman-with-body-markings-framed.jpg",
    extra: [],
  },
  // Her Yellow Glance
  "her-yellow-glance": {
    hide: false,
    main: "https://i.postimg.cc/C1ww60tr/rosh-charcoal-wave-framed.jpg",
    extra: [],
  },
  // Morning Face
  "morning-face": {
    hide: false,
    main: "https://i.postimg.cc/SRvqsMsQ/rosh-charcoal-aerial-landscape-framed.jpg",
    extra: [],
  },
  // Hands That Remember
  "hands-that-remember": {
    hide: false,
    main: "",
    extra: [],
  },
  // The Drawing Hand
  "the-drawing-hand": {
    hide: false,
    main: "",
    extra: [],
  },
};

/* ------------------------------------------------------------
 *  HOMEPAGE BIG TOP IMAGE (hero)
 *  This picture is used ONLY at the top of the homepage. Changing it
 *  does not affect the gallery or any other section.
 *  Leave "" to show a gallery artwork there instead (see below).
 * ------------------------------------------------------------ */
export const HOMEPAGE_HERO_IMAGE =
  "https://i.postimg.cc/bvNYNpYP/rosh-charcoal-artist-02-seated-blending-single-frame.jpg";

// Small label on the bottom-left corner of the hero picture.
// Leave "" for no label.  Example: "Rosh at work in the studio"
export const HOMEPAGE_HERO_CAPTION = "";

// Only used when HOMEPAGE_HERO_IMAGE above is "": the gallery artwork
// to show instead, e.g. "unspoken". Leave "" for The Quiet Hour.
export const HOMEPAGE_HERO_ARTWORK = "";

/* ------------------------------------------------------------
 *  OTHER HOMEPAGE & ABOUT PAGE PHOTOS
 *  These currently hold the original stock photos — replace each link.
 * ------------------------------------------------------------ */

// Homepage, "Drawn from observation, held in memory" section
export const HOME_ARTIST_PHOTO =
  "https://images.unsplash.com/photo-1611414779790-abb3e1ec462e?crop=entropy&cs=srgb&fm=jpg&q=90&w=1200";

// Homepage, "A portrait made for someone unforgettable" section
export const HOME_COMMISSION_PHOTO =
  "https://images.unsplash.com/photo-1761726114786-eba9854b440d?crop=entropy&cs=srgb&fm=jpg&q=90&w=1000";

// Homepage, "From the studio" — the 4 square Instagram tiles
export const HOME_INSTAGRAM_TILES = [
  "https://images.unsplash.com/photo-1748200099986-5ed2ca9ae4a6?crop=entropy&cs=srgb&fm=jpg&q=80&w=700",
  "https://images.unsplash.com/photo-1612641605722-60c66c66530c?crop=entropy&cs=srgb&fm=jpg&q=80&w=700",
  "https://images.unsplash.com/photo-1771257824559-0a4fc650d6cd?crop=entropy&cs=srgb&fm=jpg&q=80&w=700",
  "https://images.unsplash.com/photo-1674643925879-d457c6e93801?crop=entropy&cs=srgb&fm=jpg&q=80&w=700",
];

// About page, photo at the top
export const ABOUT_PHOTO =
  "https://images.unsplash.com/photo-1589637458063-7b054f0c18ab?crop=entropy&cs=srgb&fm=jpg&q=90&w=1100";


/* ===== Nothing below needs editing ===== */
export function isArtworkHidden(art) {
  return !!(art && art.slug && ARTWORK_IMAGES[art.slug] && ARTWORK_IMAGES[art.slug].hide === true);
}

export function applyArtworkImages(art) {
  if (!art || typeof art !== "object" || !art.slug) return art;
  const o = ARTWORK_IMAGES[art.slug];
  if (!o) return art;
  const main = (o.main || "").trim();
  const extra = (o.extra || []).map((x) => (x || "").trim()).filter(Boolean);
  if (!main && !extra.length) return art;
  const newMain = main || art.main_image;
  return { ...art, main_image: newMain, images: main ? [newMain, ...extra] : [...(art.images || [newMain]), ...extra] };
}
