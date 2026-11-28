/* =========================================================
   Site data: brand, skin tones, categories, products, reviews.
   Edit this file to change content without touching layout.
   ========================================================= */

const BRAND = {
  name: "Nuance", // placeholder brand name — change it here and it updates everywhere
  email: "hello@yourbrand.com",
  phone: "+00 000 000 000",
  location: "Your street, Your city",
  // Social links — replace "#" with your real profile URLs
  social: { instagram: "#", facebook: "#", tiktok: "#", pinterest: "#", youtube: "#" },
};

const IMG = "assets/images/";

/* Six skin tones, light to deep. `hex` drives swatches; `photo` is the face on the match page. */
const TONES = [
  { id: "fair",         name: "Fair",         hex: "#F2D6C2", photo: IMG + "tone-fair.jpg",         note: "Very light skin that burns easily" },
  { id: "light",        name: "Light",        hex: "#E8C0A0", photo: IMG + "tone-light.jpg",        note: "Light skin with warm or neutral undertones" },
  { id: "light-medium", name: "Light medium", hex: "#D6A580", photo: IMG + "tone-light-medium.jpg", note: "Light-to-medium skin that tans gradually" },
  { id: "medium",       name: "Medium",       hex: "#BD8660", photo: IMG + "tone-medium.jpg",       note: "Medium skin with golden or olive undertones" },
  { id: "tan",          name: "Tan",          hex: "#95603F", photo: IMG + "tone-tan.jpg",          note: "Rich tan skin with warm undertones" },
  { id: "deep",         name: "Deep",         hex: "#5E3B29", photo: IMG + "tone-deep.jpg",         note: "Deep skin with red or neutral undertones" },
];

const CATEGORIES = [
  /* `focus` sets which part of the cover photo stays visible in the square tile */
  { id: "face",   name: "Face",   image: IMG + "category-face.jpg",   focus: "50% 20%" },
  { id: "lips",   name: "Lips",   image: IMG + "category-lips.jpg",   focus: "50% 50%" },
  { id: "eyes",   name: "Eyes",   image: IMG + "category-eyes.jpg",   focus: "50% 50%" },
  { id: "cheeks", name: "Cheeks", image: IMG + "category-cheeks.jpg", focus: "50% 40%" },
  { id: "nails",  name: "Nails",  image: IMG + "category-nails.jpg",  focus: "50% 45%" },
  { id: "tools",  name: "Tools",  image: IMG + "category-tools.jpg",  focus: "50% 75%" },
];

/* Shorthand for tone lists */
const ALL = ["fair", "light", "light-medium", "medium", "tan", "deep"];
const LIGHTER = ["fair", "light", "light-medium", "medium"];
const DEEPER = ["light-medium", "medium", "tan", "deep"];

/* Product fields:
   image     main product photo (shown on cards and first in the gallery)
   gallery   extra photos for the product page: textures, swatches, application
   complexion: true  → 24 shades, 4 per skin tone
   suits     tones a colour product is recommended for
   tag       "best" (best seller) or "new" (new arrival) */
const p = (id, name, category, price, image, extra = {}) => ({
  id, name, category, price, image: IMG + image + ".jpg",
  gallery: (extra.gallery || []).map((g) => IMG + g + ".jpg"),
  rating: extra.rating || 4.6, reviews: extra.reviews || 40,
  size: extra.size || "", description: extra.description || "",
  complexion: !!extra.complexion, suits: extra.complexion ? null : (extra.suits || ALL), tag: extra.tag,
});

const PRODUCTS = [
  /* ---------- Face ---------- */
  p("full-coverage-concealer", "Full coverage concealer", "face", 40, "product-face-concealer", {
    complexion: true, tag: "best", rating: 4.8, reviews: 150, size: "6 ml / 0.2 fl oz",
    gallery: ["detail-face-foundation-on-cheek", "detail-face-foundation-swatches-01", "detail-face-foundation-range"],
    description: "A creamy, long-wearing liquid concealer that covers dark circles and blemishes while feeling light on skin. Soft matte finish in 24 shades." }),
  p("skin-tint-foundation", "Skin tint foundation", "face", 52, "product-face-foundation", {
    complexion: true, tag: "best", rating: 4.7, reviews: 212, size: "30 ml / 1 fl oz",
    gallery: ["detail-face-arm-swatches", "detail-face-foundation-swatches-02", "detail-face-foundation-swatches-03"],
    description: "Buildable medium coverage with a natural satin finish. Lets your skin show through while evening out tone." }),
  p("pressed-powder-compact", "Pressed powder compact", "face", 36, "product-face-pressed-powder", {
    complexion: true, rating: 4.5, reviews: 88, size: "9 g / 0.32 oz",
    gallery: ["detail-face-powder-pans", "detail-face-powder-texture"],
    description: "A portable pressed powder with a built-in mirror. Sets makeup and takes down shine on the go." }),
  p("loose-setting-powder", "Loose setting powder", "face", 34, "product-loose-powder-01", {
    complexion: true, tag: "new", rating: 4.6, reviews: 48, size: "10 g / 0.35 oz",
    gallery: ["detail-face-powder-texture", "detail-face-foundation-swatches-04"],
    description: "A finely milled powder that sets makeup and controls shine without looking flat." }),
  p("mineral-powder-foundation", "Mineral powder foundation", "face", 38, "product-loose-powder-02", {
    complexion: true, rating: 4.5, reviews: 96, size: "8 g / 0.28 oz",
    gallery: ["detail-face-powder-pans", "detail-face-foundation-range"],
    description: "Lightweight mineral coverage you can sheer out or build up with a brush." }),
  p("translucent-loose-powder", "Translucent loose powder", "face", 32, "product-face-loose-powder-03", {
    rating: 4.4, reviews: 61, size: "12 g / 0.42 oz",
    gallery: ["detail-face-powder-texture"],
    description: "A colourless powder that blurs pores and locks makeup in place on every skin tone." }),
  p("blurring-pressed-powder", "Blurring pressed powder", "face", 36, "product-setting-powder", {
    suits: LIGHTER, rating: 4.4, reviews: 71, size: "9 g / 0.32 oz",
    gallery: ["detail-face-powder-pans"],
    description: "Soft-focus pressed powder that smooths texture for a velvety finish." }),
  p("rosy-glow-primer", "Rosy glow primer", "face", 38, "product-face-primer-pink", {
    tag: "new", rating: 4.5, reviews: 33, size: "30 ml / 1 fl oz",
    gallery: ["detail-face-foundation-on-cheek", "model-portrait-06"],
    description: "A pink-tinted primer that brightens dull skin and helps foundation last longer." }),
  p("gentle-makeup-remover", "Gentle makeup remover", "face", 22, "product-skincare-makeup-remover", {
    rating: 4.7, reviews: 140, size: "200 ml / 6.7 fl oz",
    gallery: ["detail-skincare-removing-makeup-01", "detail-skincare-removing-makeup-02"],
    description: "Lifts long-wear makeup and mascara without rubbing or leaving skin tight." }),

  /* ---------- Lips ---------- */
  p("classic-red-lipstick", "Classic red lipstick", "lips", 30, "product-lips-lipstick-red", {
    tag: "best", rating: 4.8, reviews: 230, size: "3.5 g / 0.12 oz",
    gallery: ["product-lips-lipstick-red-open", "detail-lips-arm-swatches-red", "model-glitter-eyes"],
    description: "A true blue-red in a satin finish that flatters every skin tone." }),
  p("velvet-lip-colour", "Velvet lip colour", "lips", 28, "product-lipstick-set", {
    suits: DEEPER, tag: "best", rating: 4.7, reviews: 188, size: "3.5 g / 0.12 oz",
    gallery: ["detail-lips-arm-swatches-mauve", "detail-lips-swatches-coral", "category-lips"],
    description: "A soft-matte lipstick in warm nudes and rosy browns. Comfortable all day." }),
  p("pink-satin-lipstick", "Pink satin lipstick", "lips", 28, "product-lips-lipstick-pink", {
    suits: LIGHTER, rating: 4.5, reviews: 74, size: "3.5 g / 0.12 oz",
    gallery: ["detail-lips-arm-swatches-pink"],
    description: "A cool-toned pink with a soft satin shine." }),
  p("noir-lipstick", "Noir lipstick", "lips", 30, "product-lips-lipstick-black", {
    tag: "new", rating: 4.3, reviews: 19, size: "3.5 g / 0.12 oz",
    description: "A bold matte black for editorial looks or layering over other colours." }),
  p("glow-lip-oil", "Glow lip oil", "lips", 24, "product-lips-lip-oil", {
    suits: LIGHTER, tag: "new", rating: 4.8, reviews: 120, size: "6 ml / 0.2 fl oz",
    gallery: ["detail-lips-gloss-swatches-pink"],
    description: "A sheer pink tinted oil that nourishes and adds a glassy shine." }),
  p("sheer-lip-gloss", "Sheer lip gloss", "lips", 22, "product-lips-gloss-pink", {
    rating: 4.5, reviews: 66, size: "5 ml / 0.17 fl oz",
    gallery: ["detail-lips-gloss-swatches"],
    description: "A non-sticky gloss with a wash of soft pink." }),
  p("crystal-shine-gloss", "Crystal shine gloss", "lips", 24, "product-lips-gloss-clear-pink", {
    tag: "new", rating: 4.4, reviews: 28, size: "5 ml / 0.17 fl oz",
    gallery: ["detail-lips-gloss-swatches-pink"],
    description: "A high-shine clear gloss with a hint of pink. Wear alone or over lipstick." }),
  p("nude-lip-liner", "Nude lip liner", "lips", 18, "product-lips-liner-nude", {
    suits: LIGHTER, rating: 4.6, reviews: 97, size: "1.2 g",
    gallery: ["detail-lips-applying-liner-02", "detail-lips-liner-tip"],
    description: "A creamy liner that defines and stops lipstick from feathering." }),
  p("lip-liner-set-soft", "Lip liner set, soft nudes", "lips", 42, "product-lips-liner-set-nude", {
    suits: LIGHTER, rating: 4.7, reviews: 52, size: "6 × 1.2 g",
    gallery: ["detail-lips-applying-liner-01", "detail-lips-applying-liner-03"],
    description: "Six pink and peach nudes to line and fill lips." }),
  p("lip-liner-set-rich", "Lip liner set, rich browns", "lips", 42, "product-lips-liner-set-dark", {
    suits: DEEPER, tag: "best", rating: 4.8, reviews: 81, size: "6 × 1.2 g",
    gallery: ["detail-lips-applying-liner-04", "detail-lips-applying-liner-05"],
    description: "Six deep browns and berries made for medium to deep skin." }),
  p("lip-crayon", "Lip crayon", "lips", 20, "product-lips-liner-crayon-nude", {
    rating: 4.4, reviews: 39, size: "2.5 g",
    gallery: ["detail-lips-arm-swatches-nude"],
    description: "A chunky, twist-up crayon that lines and colours in one step." }),

  /* ---------- Eyes ---------- */
  p("nude-edit-palette", "Nude edit palette", "eyes", 58, "product-eyes-palette-nude", {
    tag: "best", rating: 4.9, reviews: 302, size: "12 × 1.1 g",
    gallery: ["detail-eyes-shadow-swatches", "model-winged-liner", "category-eyes"],
    description: "Twelve wearable mattes and shimmers, from soft champagne to deep cocoa." }),
  p("rose-quartz-palette", "Rose quartz palette", "eyes", 48, "product-eyes-palette-rose", {
    suits: LIGHTER, rating: 4.6, reviews: 91, size: "10 × 1 g",
    gallery: ["detail-eyes-shadow-swatches"],
    description: "Ten rosy mauves and pinks for a soft, romantic eye." }),
  p("golden-hour-palette", "Golden hour palette", "eyes", 54, "product-eyes-palette-gold", {
    suits: DEEPER, tag: "new", rating: 4.7, reviews: 44, size: "9 × 1.2 g",
    gallery: ["model-glitter-eyes"],
    description: "Warm bronzes and golds that glow on medium to deep skin." }),
  p("blush-pink-palette", "Blush pink palette", "eyes", 46, "product-eyes-palette-pink", {
    suits: LIGHTER, rating: 4.5, reviews: 58, size: "12 × 1 g",
    description: "Cool pinks and taupes in matte and shimmer." }),
  p("everyday-matte-palette", "Everyday matte palette", "eyes", 42, "product-eyes-palette-matte", {
    rating: 4.6, reviews: 73, size: "8 × 1.2 g",
    description: "Eight buildable mattes for a quick, polished eye." }),
  p("pro-artist-palette", "Pro artist palette", "eyes", 64, "product-eyes-palette-25", {
    rating: 4.7, reviews: 110, size: "25 × 1 g",
    description: "Twenty-five warm neutrals and berries for endless looks." }),
  p("lagoon-shadow-duo", "Lagoon shadow duo", "eyes", 26, "product-eyeshadow-blue", {
    suits: ["medium", "tan", "deep"], rating: 4.3, reviews: 22, size: "2 × 1.5 g",
    description: "Two buildable blues for a bold pop of colour on the lid or lower lash line." }),
  p("precision-liquid-liner", "Precision liquid liner", "eyes", 29, "product-eyes-liquid-liner-pen", {
    tag: "best", rating: 4.7, reviews: 140, size: "0.55 ml",
    gallery: ["detail-eyes-winged-liner", "detail-eyes-applying-liner"],
    description: "A fine felt tip for crisp wings and tightlining. Waterproof, smudge-proof black." }),
  p("dip-liquid-liner", "Dip liquid liner", "eyes", 24, "product-eyes-liquid-liner-dip", {
    rating: 4.4, reviews: 47, size: "3 ml",
    gallery: ["detail-eyes-winged-liner"],
    description: "An intense black liner with a fine brush for dramatic lines." }),
  p("rose-liquid-liner", "Rose liquid liner", "eyes", 24, "product-eyes-liquid-liner-pink", {
    tag: "new", rating: 4.2, reviews: 15, size: "0.6 ml",
    description: "Our felt-tip liner in a pink pen with a deep black formula." }),
  p("kohl-pencil", "Kohl eye pencil", "eyes", 18, "product-eyes-pencil-black-01", {
    rating: 4.5, reviews: 132, size: "1.2 g",
    gallery: ["detail-eyes-pencil-tip", "detail-eyes-pencil-swatch"],
    description: "A soft black pencil that glides on and smudges into a smoky line." }),
  p("brow-pencil", "Brow pencil", "eyes", 20, "product-eyes-brow-pencil", {
    rating: 4.6, reviews: 84, size: "1 g",
    gallery: ["model-winged-liner"],
    description: "A fine, waxy pencil for natural, hair-like brow strokes." }),
  p("lash-lift-mascara", "Lash lift mascara", "eyes", 25, "product-eyes-mascara-01", {
    tag: "best", rating: 4.5, reviews: 260, size: "9.5 ml",
    gallery: ["detail-eyes-applying-mascara-01", "detail-eyes-mascara-closeup", "detail-eyes-mascara-wand"],
    description: "Lengthens and separates for a fanned-out, lifted look. Washable formula." }),
  p("volume-mascara", "Volume mascara", "eyes", 27, "product-eyes-mascara-silver", {
    rating: 4.4, reviews: 98, size: "8 ml",
    gallery: ["detail-eyes-applying-mascara-02", "detail-eyes-mascara-texture"],
    description: "Thick, blackest-black volume with a soft brush that won't clump." }),
  p("clear-brow-gel", "Clear brow gel", "eyes", 19, "product-eyes-brow-gel", {
    rating: 4.2, reviews: 35, size: "6 ml",
    description: "Sets brows in place all day with a flexible, non-crunchy hold." }),
  p("natural-false-lashes", "Natural false lashes", "eyes", 16, "product-eyes-lashes-01", {
    rating: 4.3, reviews: 57, size: "1 pair",
    gallery: ["detail-eyes-applying-lashes-01", "detail-eyes-lash-tweezers"],
    description: "Wispy, lightweight lashes for an everyday lift." }),
  p("volume-false-lashes", "Volume false lashes", "eyes", 18, "product-eyes-lashes-02", {
    tag: "new", rating: 4.5, reviews: 42, size: "1 pair",
    gallery: ["detail-eyes-applying-lashes-02"],
    description: "Full, fluttery lashes for evenings and photos." }),

  /* ---------- Cheeks ---------- */
  p("soft-matte-blush", "Soft matte blush", "cheeks", 32, "product-cheeks-blush-compact", {
    suits: LIGHTER, tag: "best", rating: 4.8, reviews: 175, size: "6 g / 0.21 oz",
    gallery: ["detail-cheeks-blush-texture", "detail-cheeks-blush-swatches"],
    description: "A dusty rose powder blush that blends into a natural flush." }),
  p("berry-blush", "Berry blush", "cheeks", 32, "product-cheeks-blush-compact-02", {
    suits: DEEPER, rating: 4.6, reviews: 63, size: "6 g / 0.21 oz",
    gallery: ["detail-cheeks-blush-pans"],
    description: "A rich berry pink that shows up beautifully on deeper skin." }),
  p("liquid-blush", "Liquid blush", "cheeks", 30, "product-cheeks-liquid-blush", {
    suits: ["light", "light-medium", "medium", "tan"], tag: "new", rating: 4.7, reviews: 133, size: "7.5 ml / 0.25 fl oz",
    gallery: ["detail-cheeks-blush-swatches", "model-soft-glam"],
    description: "One drop gives a dewy, buildable flush that lasts." }),
  p("cream-cheek-palette", "Cream cheek palette", "cheeks", 44, "product-cheeks-cream-palette", {
    rating: 4.5, reviews: 57, size: "10 × 1.5 g",
    gallery: ["detail-cheeks-blush-pans", "detail-face-bronze-texture"],
    description: "Ten cream blushes and bronzers to mix your perfect cheek colour." }),
  p("cream-blush-pot", "Cream blush pot", "cheeks", 28, "product-cheeks-cream-blush-pot", {
    suits: ["light", "light-medium", "medium", "tan"], tag: "new", rating: 4.7, reviews: 64, size: "4 g / 0.14 oz",
    gallery: ["detail-cheeks-applying-blush", "detail-cheeks-blush-swatches"],
    description: "A bouncy coral-rose cream that melts into skin with your fingertips." }),
  p("satin-blush-rose", "Satin blush, rose", "cheeks", 34, "product-cheeks-blush-rose-gold", {
    suits: DEEPER, rating: 4.6, reviews: 48, size: "5 g / 0.18 oz",
    gallery: ["detail-cheeks-applying-blush", "detail-cheeks-blush-pans"],
    description: "A deep rose powder with a soft satin sheen, in a mirrored compact." }),
  p("petal-blush", "Petal blush", "cheeks", 32, "product-cheeks-blush-gold-compact", {
    suits: LIGHTER, rating: 4.5, reviews: 39, size: "5 g / 0.18 oz",
    gallery: ["detail-cheeks-blush-texture"],
    description: "A sheer petal pink that gives fair to medium skin a fresh flush." }),
  p("sun-kissed-bronzer", "Sun-kissed bronzer", "cheeks", 36, "product-cheeks-bronzer-compact", {
    suits: ["light-medium", "medium", "tan"], tag: "best", rating: 4.8, reviews: 196, size: "8 g / 0.28 oz",
    gallery: ["detail-cheeks-applying-bronzer-01", "detail-cheeks-bronzer-texture"],
    description: "A warm, matte bronzer that adds natural-looking warmth without orange tones." }),
  p("soft-matte-bronzer", "Soft matte bronzer", "cheeks", 34, "product-cheeks-matte-bronzer", {
    suits: ["fair", "light", "light-medium"], rating: 4.6, reviews: 82, size: "8 g / 0.28 oz",
    gallery: ["detail-cheeks-applying-bronzer-02", "detail-cheeks-bronzer-texture"],
    description: "A cool-toned taupe bronzer for subtle contour on lighter skin." }),
  p("shimmer-bronzer", "Shimmer bronzer", "cheeks", 36, "product-cheeks-shimmer-bronzer", {
    suits: ["light-medium", "medium", "tan", "deep"], tag: "new", rating: 4.5, reviews: 41, size: "9 g / 0.32 oz",
    gallery: ["detail-cheeks-bronzer-texture", "detail-cheeks-applying-bronzer-01"],
    description: "A golden bronzer with a fine shimmer for a sunlit glow." }),
  p("terracotta-bronzer", "Terracotta bronzer", "cheeks", 36, "product-cheeks-bronzer-terracotta", {
    suits: ["medium", "tan", "deep"], rating: 4.7, reviews: 77, size: "8 g / 0.28 oz",
    gallery: ["detail-cheeks-applying-bronzer-02", "detail-face-bronze-texture"],
    description: "A rich terracotta that shows up warm and natural on tan and deep skin." }),

  /* ---------- Nails ---------- */
  p("classic-red-polish", "Classic red nail polish", "nails", 16, "product-nails-polish-red", {
    tag: "best", rating: 4.8, reviews: 143, size: "12 ml",
    gallery: ["detail-nails-polish-red-spill"],
    description: "A glossy true red that dries fast and lasts up to seven days." }),
  p("merlot-polish", "Merlot nail polish", "nails", 16, "product-nails-polish-burgundy", {
    rating: 4.7, reviews: 88, size: "12 ml",
    gallery: ["detail-nails-polish-burgundy"],
    description: "A deep wine shade that looks polished on every skin tone." }),
  p("ballet-pink-polish", "Ballet pink nail polish", "nails", 16, "product-nails-polish-pink", {
    rating: 4.6, reviews: 71, size: "12 ml",
    description: "A soft, sheer pink for a clean everyday manicure." }),
  p("cobalt-polish", "Cobalt nail polish", "nails", 16, "product-nails-polish-blue", {
    tag: "new", rating: 4.4, reviews: 23, size: "12 ml",
    description: "A saturated cobalt blue in one opaque coat." }),
  p("violet-polish", "Violet nail polish", "nails", 16, "product-nails-polish-purple", {
    tag: "new", rating: 4.4, reviews: 18, size: "12 ml",
    description: "A bright, glossy violet for a bold pop of colour." }),
  p("midnight-polish", "Midnight nail polish", "nails", 16, "product-nails-polish-black", {
    rating: 4.5, reviews: 36, size: "12 ml",
    description: "A jet black with a high-shine finish." }),
  p("glossy-top-coat", "Glossy top coat", "nails", 14, "product-nails-polish-clear", {
    rating: 4.7, reviews: 102, size: "12 ml",
    description: "Seals in colour, adds shine and helps stop chips." }),
  p("polish-trio", "Nail polish trio", "nails", 40, "product-nails-polish-trio", {
    tag: "best", rating: 4.6, reviews: 57, size: "3 × 12 ml",
    description: "Violet, raspberry and teal in one gift set." }),
  p("press-on-nails", "Press-on nail tips", "nails", 22, "product-nails-press-on-tips", {
    tag: "new", rating: 4.3, reviews: 29, size: "504 tips, 12 sizes",
    description: "Clear medium coffin tips to shape, paint and press on at home." }),
  p("nail-buffer", "Nail buffer", "nails", 8, "product-nails-buffer-pink", {
    rating: 4.4, reviews: 46,
    description: "A two-sided buffer that smooths ridges and adds natural shine." }),
  p("nail-file-set", "Nail file set", "nails", 10, "product-nails-files-black", {
    rating: 4.5, reviews: 52, size: "2 files",
    description: "Fine and medium grit files for shaping natural and acrylic nails." }),
  p("cuticle-scissors", "Cuticle scissors", "nails", 14, "product-nails-cuticle-scissors", {
    rating: 4.6, reviews: 31,
    description: "Curved stainless steel scissors for neat cuticles." }),
  p("nail-brush", "Nail brush", "nails", 9, "product-nails-scrub-brush", {
    rating: 4.3, reviews: 14,
    description: "Cleans under and around nails before you paint." }),
  p("led-nail-lamp", "LED nail lamp", "nails", 45, "product-nails-uv-lamp", {
    rating: 4.5, reviews: 39,
    description: "Cures gel polish in 60 seconds with an automatic timer." }),

  /* ---------- Tools ---------- */
  p("everyday-brush-set", "Everyday brush set", "tools", 48, "product-tools-brush-set-taupe", {
    tag: "best", rating: 4.6, reviews: 84, size: "15 brushes and 2 puffs",
    gallery: ["detail-tools-brushes-in-hand", "detail-tools-model-brushes"],
    description: "Soft synthetic brushes for face and eyes, plus two powder puffs." }),
  p("pink-brush-set", "Pink brush set", "tools", 44, "product-tools-brush-set-pink", {
    tag: "new", rating: 4.5, reviews: 26, size: "10 brushes",
    gallery: ["detail-tools-brush-abstract", "detail-tools-model-brushes"],
    description: "Ten fluffy brushes with frosted pink handles." }),
  p("pro-brush-set", "Pro brush set", "tools", 58, "product-tools-brush-set-black", {
    rating: 4.7, reviews: 71, size: "14 brushes",
    gallery: ["detail-tools-brushes-in-hand"],
    description: "Dense face brushes and precise eye brushes in one set." }),
  p("kabuki-brush", "Kabuki brush", "tools", 26, "product-tools-kabuki-brush", {
    rating: 4.6, reviews: 58,
    description: "A dense, rounded brush for buffing foundation and powder." }),
  p("foundation-brush", "Foundation brush", "tools", 18, "product-tools-foundation-brush", {
    rating: 4.4, reviews: 44,
    description: "A flat, tapered brush for smooth liquid foundation." }),
  p("rose-gold-powder-brush", "Rose gold powder brush", "tools", 22, "product-tools-powder-brush-rose-gold", {
    rating: 4.5, reviews: 37,
    description: "A fluffy brush for setting powder and soft bronzer." }),
  p("fan-brush", "Fan highlight brush", "tools", 16, "product-tools-fan-brush-01", {
    rating: 4.3, reviews: 21,
    description: "Sweeps highlighter onto cheekbones and dusts away fallout." }),
  p("brow-duo-brush", "Brow duo brush", "tools", 14, "product-tools-brow-duo-brush", {
    rating: 4.4, reviews: 30,
    description: "An angled brush and spoolie to shape and blend brows." }),
  p("blending-sponge-set", "Blending sponge set", "tools", 20, "product-tools-sponge-set-pink", {
    tag: "best", rating: 4.7, reviews: 156, size: "5 sponges",
    description: "Soft sponges for streak-free foundation and concealer." }),
  p("powder-puff-trio", "Powder puff trio", "tools", 15, "product-tools-powder-puffs-set", {
    tag: "new", rating: 4.5, reviews: 33, size: "3 puffs",
    description: "Velvety triangle puffs for pressing in powder." }),
  p("lash-curler", "Lash curler", "tools", 18, "product-tools-lash-curler-pink-02", {
    rating: 4.4, reviews: 49,
    gallery: ["detail-eyes-curling-lashes", "detail-eyes-lash-curler-on-eye"],
    description: "Gently lifts lashes without pinching. Includes a spare pad." }),
  p("compact-mirror", "Compact mirror", "tools", 16, "product-tools-mirror-white", {
    rating: 4.6, reviews: 27,
    description: "A slim double-sided mirror with regular and magnified views." }),
];

/* ---------- Product colours ----------
   shades: colours a customer chooses between (shown as dots and a shade picker)
   pans:   colours inside a palette or set (shown as a mini palette strip)
   Complexion products don't need this: they use the 24 skin-tone shades. */
const COLOURS = {
  "classic-red-lipstick": { shades: [["Classic red", "#B3122E"], ["Cherry", "#9E1B32"], ["Scarlet", "#D2232A"], ["Brick", "#8E2C21"]] },
  "velvet-lip-colour":    { shades: [["Rosewood", "#9A5B55"], ["Toffee", "#8A5A44"], ["Mauve", "#A0646C"], ["Spice", "#A04A3A"], ["Cocoa", "#6B3E33"], ["Fig", "#6E3443"]] },
  "pink-satin-lipstick":  { shades: [["Ballet", "#E7A1B0"], ["Peony", "#D9708A"], ["Fuchsia", "#C2185B"]] },
  "noir-lipstick":        { shades: [["Noir", "#1E1A1A"], ["Plum noir", "#3B1F2B"]] },
  "glow-lip-oil":         { shades: [["Clear pink", "#F4B6C2"], ["Rose", "#D98A95"], ["Berry", "#A8445C"]] },
  "sheer-lip-gloss":      { shades: [["Petal", "#F2A7B5"], ["Honey", "#D9A07A"], ["Coral", "#EE8A7A"]] },
  "crystal-shine-gloss":  { shades: [["Crystal", "#F6DCE2"]] },
  "nude-lip-liner":       { shades: [["Bare", "#C99A86"], ["Blush nude", "#B9806F"], ["Spice", "#9C6150"], ["Chestnut", "#7A4535"]] },
  "lip-liner-set-soft":   { pans: ["#E6B2A6", "#D49A8A", "#C98B7E", "#B97A6C", "#A8685C", "#E3A3A8"], pansLabel: "6 liners" },
  "lip-liner-set-rich":   { pans: ["#8A4B3A", "#6E3A2E", "#7A2E3A", "#5A2A24", "#3F1E1A", "#924A4F"], pansLabel: "6 liners" },
  "lip-crayon":           { shades: [["Nude", "#C48A76"], ["Rose", "#B76E79"], ["Brick", "#9C4A3A"], ["Berry", "#7E2F45"]] },

  "nude-edit-palette":    { pans: ["#F3DCC6", "#E8C3A1", "#D7A27C", "#C38A66", "#A86E4E", "#8C5539", "#6F3F2A", "#4E2C1F", "#E9D3B5", "#CFAE8B", "#B98A6A", "#3A241A"] },
  "rose-quartz-palette":  { pans: ["#F2D3D5", "#E7B3B8", "#D99AA1", "#C47F87", "#B0656F", "#93525A", "#E8C6C0", "#C89A96", "#A06E70", "#6E4246"] },
  "golden-hour-palette":  { pans: ["#F1D58A", "#E3B65C", "#C98F3A", "#A86E2C", "#8A5222", "#6B3A18", "#D4A06A", "#B07A4A", "#5A3020"] },
  "blush-pink-palette":   { pans: ["#F6D1D9", "#EDB3C0", "#E096A8", "#CC7A8E", "#B66076", "#E9C9C3", "#C9A49F", "#A9827E", "#8A615E", "#F0E0DA", "#D8B7AE", "#7A4B4B"] },
  "everyday-matte-palette": { pans: ["#EED8C4", "#DDBC9F", "#C89D7E", "#AD7F62", "#90644B", "#714C38", "#553729", "#3A2419"] },
  "pro-artist-palette":   { pans: ["#F4E1CF", "#E7C3A3", "#D59B74", "#C07B55", "#A65F3F", "#8A472E", "#6E3424", "#B3475A", "#8E2F45", "#5A1F2E"], pansLabel: "25 shades" },
  "lagoon-shadow-duo":    { pans: ["#3E7CB1", "#1F4E79"], pansLabel: "2 shades" },
  "precision-liquid-liner": { shades: [["Black", "#141414"], ["Brown", "#4A2E22"]] },
  "dip-liquid-liner":     { shades: [["Black", "#141414"]] },
  "rose-liquid-liner":    { shades: [["Black", "#141414"]] },
  "kohl-pencil":          { shades: [["Black", "#141414"], ["Brown", "#4A2E22"], ["Plum", "#4B2A3A"], ["Navy", "#1F2A44"], ["Forest", "#2F4A3A"]] },
  "brow-pencil":          { shades: [["Blonde", "#B08A62"], ["Taupe", "#8A7060"], ["Brown", "#5C4033"], ["Ebony", "#2E211B"]] },
  "lash-lift-mascara":    { shades: [["Black", "#141414"]] },
  "volume-mascara":       { shades: [["Black", "#141414"], ["Brown black", "#2B1D16"]] },

  "soft-matte-blush":     { shades: [["Dusty rose", "#C97C80"], ["Peach", "#E59A82"], ["Mauve", "#A8676F"]] },
  "berry-blush":          { shades: [["Berry", "#9E3B5A"], ["Plum", "#7A2E4A"]] },
  "liquid-blush":         { shades: [["Rose", "#D26A7A"], ["Coral", "#E57B66"], ["Berry", "#A8445C"]] },
  "cream-cheek-palette":  { pans: ["#E78D84", "#D9747A", "#C25E6A", "#E5A07E", "#C98A62", "#A86A48", "#8A5236", "#F2B5A8", "#B3485A", "#6E3A2C"] },
  "cream-blush-pot":      { shades: [["Coral rose", "#D9706A"], ["Pink", "#E58A9A"]] },
  "satin-blush-rose":     { shades: [["Rose", "#B35063"], ["Wine", "#8A2F45"]] },
  "petal-blush":          { shades: [["Petal", "#E8A1AE"]] },
  "sun-kissed-bronzer":   { shades: [["Light", "#C08A60"], ["Medium", "#A4704A"], ["Deep", "#7E4E30"]] },
  "soft-matte-bronzer":   { shades: [["Fair", "#B99478"], ["Light", "#A88066"]] },
  "shimmer-bronzer":      { shades: [["Gold", "#C9965C"], ["Bronze", "#9C6A3E"]] },
  "terracotta-bronzer":   { shades: [["Terracotta", "#B4683F"], ["Deep terracotta", "#8E4A2A"]] },

  "classic-red-polish":   { shades: [["Classic red", "#C1121F"]] },
  "merlot-polish":        { shades: [["Merlot", "#6D1A2B"]] },
  "ballet-pink-polish":   { shades: [["Ballet pink", "#F1B8C4"]] },
  "cobalt-polish":        { shades: [["Cobalt", "#1F4FB8"]] },
  "violet-polish":        { shades: [["Violet", "#7B2FBE"]] },
  "midnight-polish":      { shades: [["Midnight", "#141414"]] },
  "glossy-top-coat":      { shades: [["Clear", "#F4F1EE"]] },
  "polish-trio":          { pans: ["#7B2FBE", "#C2185B", "#138C8C"], pansLabel: "3 colours" },
};
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
PRODUCTS.forEach((item) => {
  const c = COLOURS[item.id];
  item.shades = c && c.shades ? c.shades.map(([name, hex]) => ({ id: slug(name), name, hex })) : null;
  item.pans = c && c.pans ? c.pans : null;
  item.pansLabel = c && c.pansLabel ? c.pansLabel : null;
});

/* Placeholder reviews — replace with real customer reviews before launch. */
const REVIEWS = [
  { name: "Amara K.", tone: "deep", product: "full-coverage-concealer", shade: "Deep 2", rating: 5,
    photo: IMG + "model-portrait-deep-01.jpg",
    text: "The first concealer that doesn't go grey under my eyes. The shade finder got it right first time." },
  { name: "Sofia R.", tone: "medium", product: "velvet-lip-colour", shade: "Rosewood", rating: 5,
    photo: IMG + "model-portrait-03.jpg",
    text: "Soft, comfortable and still there after lunch. I've bought it in two more shades." },
  { name: "Leila M.", tone: "light", product: "skin-tint-foundation", shade: "Light 3", rating: 4,
    photo: IMG + "model-portrait-02.jpg",
    text: "Looks like skin, not makeup. I'd love a slightly longer wear, but the finish is beautiful." },
  { name: "Priya S.", tone: "tan", product: "sun-kissed-bronzer", shade: "Medium", rating: 5,
    photo: IMG + "model-portrait-04.jpg",
    text: "Finally a bronzer that looks warm on me, not orange or muddy. A little goes a long way." },
  { name: "Hana L.", tone: "fair", product: "soft-matte-blush", shade: "Dusty rose", rating: 4,
    photo: IMG + "model-portrait-06.jpg",
    text: "Pretty, soft colour that's easy to blend. I just wish the compact had a bigger mirror." },
];
