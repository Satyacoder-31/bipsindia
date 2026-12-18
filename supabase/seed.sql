-- ============================================================================
-- VIPS India — Seed Data (Roles, Categories, Collections, 32 Kurtis, Variants, CMS)
-- ============================================================================

-- 1. ROLES
insert into public.roles (slug, name, permissions) values
  ('super_admin', 'Super Admin', '{"all": true}'::jsonb),
  ('manager', 'Operations Manager', '{"orders": true, "buyers": true, "pricing": true, "reports": true, "cms": true}'::jsonb),
  ('inventory_staff', 'Inventory Staff', '{"products": true, "variants": true, "stock": true}'::jsonb),
  ('sales_staff', 'Sales & Dispatch Staff', '{"orders": true, "quotes": true, "enquiries": true}'::jsonb),
  ('buyer', 'Wholesale Buyer', '{"catalog": true, "checkout": true, "account": true}'::jsonb)
on conflict (slug) do nothing;

-- 2. CATEGORIES
insert into public.categories (slug, name, description, sort_order) values
  ('anarkali', 'Anarkali', 'Flared festive and evening Anarkali kurtis', 1),
  ('straight-cut', 'Straight-Cut', 'Classic straight-cut daily and office kurtis', 2),
  ('co-ord-sets', 'Co-ord Sets', 'Two-piece ethnic tunic and palazzo sets', 3),
  ('a-line', 'A-Line', 'Flattering A-line kurtis in cotton and modal', 4),
  ('festive-sets', 'Festive Sets', 'Three-piece kurta, trouser, and dupatta ensembles', 5),
  ('plus-size', 'Plus Size', 'Curvy 3XL–6XL proportioned ethnic wear', 6)
on conflict (slug) do nothing;

-- 3. COLLECTIONS
insert into public.collections (slug, title, subtitle, eyebrow, description, image_url, moq_note, starting_price, sort_order) values
  ('festive', 'Festive Zardozi & Silk', 'Wedding, Diwali & Boutique Occasion Edit', 'Collection 01', 'Chanderi silk blends, Patola-inspired weaves, and hand-embroidered zardozi Anarkalis.', '/images/hero-vips.jpg', 'MOQ 1 Set (5–6 Pcs)', 640, 1),
  ('daily', 'Daily Wear Pure Cotton', '60x60 Cambric & Breathable Modal', 'Collection 02', 'Pre-shrunk, colorfast Ahmedabad handblock and minimalist embroidered kurtis.', '/images/kurti-cotton-green.jpg', 'MOQ 2 Sets (10 Pcs)', 385, 2),
  ('party', 'Party Wear Georgette', 'Evening Glamour & Sequin Drape', 'Collection 03', 'Fluid georgette Anarkalis and Roman silk sets featuring cutdana and mirror-work.', '/images/kurti-georgette-party.jpg', 'MOQ 1 Set (5 Pcs)', 615, 3),
  ('coords', 'Designer Co-ord Sets', 'Modern Tailored Two-Piece Ensembles', 'Collection 04', 'Liva-grade modal and digital muslin tunic-palazzo co-ords with deep pockets.', '/images/kurti-coord-mustard.jpg', 'MOQ 1 Set (5 Pcs)', 685, 4),
  ('plus-size', 'Plus Size Edit (3XL–6XL)', 'Inclusive Proportions, Zero Compromise', 'Collection 05', 'Thoughtfully graded extended-size kurtis in silk blends, georgette, and cotton.', '/images/kurti-plus-navy.jpg', 'MOQ 1 Set (4 Pcs)', 525, 5)
on conflict (slug) do nothing;

-- 4. SEED 32 KURTI PRODUCTS & AUTO-GENERATE VARIANTS
do $$
declare
  v_cat_anarkali uuid := (select id from public.categories where slug = 'anarkali');
  v_cat_straight uuid := (select id from public.categories where slug = 'straight-cut');
  v_cat_coords uuid := (select id from public.categories where slug = 'co-ord-sets');
  v_cat_aline uuid := (select id from public.categories where slug = 'a-line');
  v_cat_festive uuid := (select id from public.categories where slug = 'festive-sets');
  v_cat_plus uuid := (select id from public.categories where slug = 'plus-size');

  v_col_festive uuid := (select id from public.collections where slug = 'festive');
  v_col_daily uuid := (select id from public.collections where slug = 'daily');
  v_col_party uuid := (select id from public.collections where slug = 'party');
  v_col_coords uuid := (select id from public.collections where slug = 'coords');
  v_col_plus uuid := (select id from public.collections where slug = 'plus-size');

  v_prod record;
  v_size text;
  v_sizes text[];
begin
  create temp table if not exists tmp_kurti_seeds (
    sku text,
    slug text,
    name text,
    cat_id uuid,
    col_id uuid,
    fabric text,
    color text,
    color_hex text,
    occasion text,
    pack_label text,
    pcs_per_pack int,
    moq_packs int,
    base_price numeric,
    mrp numeric,
    image_main text,
    image_alt text,
    gsm text,
    embroidery text,
    length_in text,
    descr text,
    is_new boolean,
    is_best boolean,
    sizes text[]
  ) on commit drop;

  insert into tmp_kurti_seeds values
    ('VIPS-ANR-101', 'zardozi-heritage-silk-anarkali-kurti-vips-101', 'Zardozi Heritage Silk Anarkali Kurti', v_cat_anarkali, v_col_festive, 'Silk Blend', 'Deep Maroon', '#4A0E1B', 'Festive', 'Set of 6 (S–3XL)', 6, 1, 895, 2299, '/images/hero-vips.jpg', '/images/kurti-georgette-party.jpg', '145 GSM Lining Included', 'Hand Zardozi & Antique Gota Patti', '48"', 'Signature Ahmedabad festive Anarkali crafted in breathable silk-blend.', true, true, array['S','M','L','XL','XXL','3XL']),
    ('VIPS-STR-102', 'noor-ivory-woven-chanderi-straight-kurti-vips-102', 'Noor Ivory Woven Chanderi Straight Kurti', v_cat_straight, v_col_festive, 'Chanderi Silk', 'Warm Ivory', '#EFE7DB', 'Festive', 'Set of 5 (S–XXL)', 5, 1, 640, 1699, '/images/editorial-ivory-kurti.jpg', '/images/fabric-craft.jpg', '120 GSM With Mulmul Lining', 'Zari Woven Border & Resham Yoke', '44"', 'Luminous ivory Chanderi straight kurti tailored for boutique festive racks.', true, true, array['S','M','L','XL','XXL']),
    ('VIPS-COT-103', 'bagru-emerald-mirror-yoke-cotton-kurti-vips-103', 'Bagru Emerald Mirror-Yoke Cotton Kurti', v_cat_straight, v_col_daily, 'Pure Cotton', 'Emerald', '#1F5C42', 'Daily Wear', 'Set of 5 (S–XXL)', 5, 2, 410, 1099, '/images/kurti-cotton-green.jpg', '/images/editorial-ivory-kurti.jpg', '60x60 Cambric Cotton', 'Kutchi Mirror & Thread Kantha', '42"', 'High-rotation daily wear 60x60 cambric cotton kurti with fast-color handblock motifs.', false, true, array['S','M','L','XL','XXL']),
    ('VIPS-PTY-104', 'mehfil-burgundy-sequin-georgette-anarkali-vips-104', 'Mehfil Burgundy Sequin Georgette Anarkali', v_cat_anarkali, v_col_party, 'Georgette', 'Burgundy', '#5E1124', 'Party Wear', 'Set of 5 (S–XXL)', 5, 1, 960, 2599, '/images/kurti-georgette-party.jpg', '/images/hero-vips.jpg', '90 GSM Faux Georgette + Crepe Lining', 'Micro-Sequin & Zari Vine', '50"', 'Evening-ready party wear flared Anarkali with fluid drape.', true, false, array['S','M','L','XL','XXL']),
    ('VIPS-CRD-105', 'sabarmati-mustard-modal-ethnic-co-ord-set-vips-105', 'Sabarmati Mustard Modal Ethnic Co-ord Set', v_cat_coords, v_col_coords, 'Modal Rayon', 'Mustard Gold', '#C58B2B', 'Office & Resort', 'Set of 5 (S–XXL)', 5, 1, 720, 1899, '/images/kurti-coord-mustard.jpg', '/images/editorial-ivory-kurti.jpg', '140 GSM Liva-Grade Modal', 'Minimal Pintucks & Antique Buttons', '34" Top / 39" Pant', 'Two-piece tailored tunic and straight-palazzo co-ord set.', true, true, array['S','M','L','XL','XXL']),
    ('VIPS-PLS-106', 'navratna-midnight-navy-plus-size-a-line-vips-106', 'Navratna Midnight Navy Plus-Size A-Line', v_cat_plus, v_col_plus, 'Silk Blend', 'Midnight Navy', '#18243E', 'Festive', 'Set of 4 (3XL–6XL)', 4, 1, 790, 2099, '/images/kurti-plus-navy.jpg', '/images/fabric-craft.jpg', '135 GSM Slub Silk + Cotton Lining', 'Resham Floral & Silver-Gold Zari', '45"', 'Specially graded curvy silhouette with relaxed armhole ease.', true, true, array['3XL','4XL','5XL','6XL']),
    ('VIPS-FES-107', 'rani-bagh-velvet-touch-silk-festive-set-vips-107', 'Rani Bagh Velvet-Touch Silk Festive Set', v_cat_festive, v_col_festive, 'Silk Blend', 'Deep Maroon', '#4A0E1B', 'Festive', 'Set of 5 (S–XXL)', 5, 1, 1120, 2999, '/images/hero-vips.jpg', '/images/fabric-craft.jpg', '150 GSM Festive Silk', 'Aari & Dabka Border Work', '46"', '3-piece festive kurti, pant, and scalloped organza dupatta ensemble.', false, true, array['S','M','L','XL','XXL']),
    ('VIPS-ALN-108', 'kutch-ivory-gold-muslin-a-line-kurti-vips-108', 'Kutch Ivory & Gold Muslin A-Line Kurti', v_cat_aline, v_col_daily, 'Muslin', 'Warm Ivory', '#EFE7DB', 'Office & Resort', 'Set of 5 (S–XXL)', 5, 1, 545, 1499, '/images/editorial-ivory-kurti.jpg', '/images/kurti-coord-mustard.jpg', '110 GSM Pure Muslin', 'Subtle Gotta & French Knots', '44"', 'Feather-light muslin A-line tunic offering effortless fall.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-COT-109', 'jaipuri-neem-green-ajrakh-straight-kurti-vips-109', 'Jaipuri Neem Green Ajrakh Straight Kurti', v_cat_straight, v_col_daily, 'Pure Cotton', 'Emerald', '#1F5C42', 'Daily Wear', 'Set of 5 (M–3XL)', 5, 2, 385, 999, '/images/kurti-cotton-green.jpg', '/images/fabric-craft.jpg', '60x60 Cambric Cotton', 'Crochet Lace Placket', '42"', 'All-season fast-moving daily cotton kurti with pre-shrunk finish.', false, false, array['M','L','XL','XXL','3XL']),
    ('VIPS-PTY-110', 'shabnam-wine-embroidered-georgette-gown-kurti-vips-110', 'Shabnam Wine Embroidered Georgette Gown Kurti', v_cat_anarkali, v_col_party, 'Georgette', 'Burgundy', '#5E1124', 'Party Wear', 'Set of 5 (S–XXL)', 5, 1, 1040, 2799, '/images/kurti-georgette-party.jpg', '/images/editorial-ivory-kurti.jpg', '95 GSM Heavy Georgette', 'Pearl & Cutdana Handwork', '51"', 'Statement cocktail-ready long Anarkali with cutdana neckline.', true, false, array['S','M','L','XL','XXL']),
    ('VIPS-CRD-111', 'saffron-pleated-modal-tunic-co-ord-set-vips-111', 'Saffron Pleated Modal Tunic Co-ord Set', v_cat_coords, v_col_coords, 'Modal Rayon', 'Mustard Gold', '#C58B2B', 'Office & Resort', 'Set of 5 (S–XXL)', 5, 1, 685, 1799, '/images/kurti-coord-mustard.jpg', '/images/kurti-cotton-green.jpg', '140 GSM Modal Satin', 'Knife Pleats & Mandarin Collar', '32" Top / 38" Pant', 'Contemporary Indo-western co-ord crafted in buttery modal satin.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-PLS-112', 'indigo-royal-plus-size-chanderi-straight-set-vips-112', 'Indigo Royal Plus-Size Chanderi Straight Set', v_cat_plus, v_col_plus, 'Chanderi Silk', 'Midnight Navy', '#18243E', 'Festive', 'Set of 4 (3XL–6XL)', 4, 1, 860, 2199, '/images/kurti-plus-navy.jpg', '/images/editorial-ivory-kurti.jpg', '125 GSM Chanderi + Cotton Inner', 'Metallic Thread Yoke', '45"', 'Extended-size festive straight kurti and comfort-waist trouser.', false, false, array['3XL','4XL','5XL','6XL']),
    ('VIPS-FES-113', 'darbar-maroon-patola-border-silk-kurti-vips-113', 'Darbar Maroon Patola-Border Silk Kurti', v_cat_festive, v_col_festive, 'Silk Blend', 'Deep Maroon', '#4A0E1B', 'Festive', 'Set of 5 (S–XXL)', 5, 1, 925, 2399, '/images/hero-vips.jpg', '/images/editorial-ivory-kurti.jpg', '140 GSM Dola Silk Blend', 'Woven Patola Jacquard & Zari', '45"', 'Inspired by Patan Patola heritage with jewel-toned jacquard borders.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-STR-114', 'champa-ivory-chikankari-cotton-straight-kurti-vips-114', 'Champa Ivory Chikankari Cotton Straight Kurti', v_cat_straight, v_col_daily, 'Pure Cotton', 'Warm Ivory', '#EFE7DB', 'Daily Wear', 'Set of 5 (S–XXL)', 5, 2, 465, 1249, '/images/editorial-ivory-kurti.jpg', '/images/kurti-cotton-green.jpg', '60x60 Malmal Cotton', 'Schiffli & Shadow Threadwork', '43"', 'Breathable summer favorite with all-over tonal embroidery.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-ALN-115', 'vana-emerald-handloom-slub-a-line-kurti-vips-115', 'Vana Emerald Handloom Slub A-Line Kurti', v_cat_aline, v_col_daily, 'Pure Cotton', 'Emerald', '#1F5C42', 'Office & Resort', 'Set of 5 (S–XXL)', 5, 1, 495, 1299, '/images/kurti-cotton-green.jpg', '/images/kurti-coord-mustard.jpg', '130 GSM Cotton Slub', 'Wooden Button & Mirror Placket', '44"', 'Textured slub cotton A-line silhouette designed for workwear.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-PTY-116', 'noorani-wine-tiered-georgette-party-kurti-vips-116', 'Noorani Wine Tiered Georgette Party Kurti', v_cat_festive, v_col_party, 'Georgette', 'Burgundy', '#5E1124', 'Party Wear', 'Set of 5 (S–XXL)', 5, 1, 880, 2299, '/images/kurti-georgette-party.jpg', '/images/fabric-craft.jpg', '90 GSM Georgette', 'Zari Scallop Sleeves & Neck', '47"', 'Three-tier festive georgette kurti offering dramatic movement.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-CRD-117', 'marigold-rust-printed-muslin-co-ord-set-vips-117', 'Marigold Rust Printed Muslin Co-ord Set', v_cat_coords, v_col_coords, 'Muslin', 'Mustard Gold', '#C58B2B', 'Office & Resort', 'Set of 5 (S–XXL)', 5, 1, 745, 1999, '/images/kurti-coord-mustard.jpg', '/images/hero-vips.jpg', '115 GSM Digital Print Muslin', 'Hand-Tacked Sequins on Collar', '33" Top / 39" Pant', 'Resort-inspired high-margin co-ord set featuring Ahmedabad botanical prints.', true, false, array['S','M','L','XL','XXL']),
    ('VIPS-PLS-118', 'nawab-navy-rayon-flex-plus-size-kurti-vips-118', 'Nawab Navy Rayon Flex Plus-Size Kurti', v_cat_plus, v_col_plus, 'Modal Rayon', 'Midnight Navy', '#18243E', 'Daily Wear', 'Set of 4 (3XL–6XL)', 4, 1, 560, 1499, '/images/kurti-plus-navy.jpg', '/images/kurti-cotton-green.jpg', '140 GSM Heavy Rayon', 'Geometric Gold Threading', '44"', 'Breathable everyday plus-size kurti with generous hip ease.', false, false, array['3XL','4XL','5XL','6XL']),
    ('VIPS-ANR-119', 'ruhani-ivory-gold-angrakha-chanderi-anarkali-vips-119', 'Ruhani Ivory & Gold Angrakha Chanderi Anarkali', v_cat_anarkali, v_col_festive, 'Chanderi Silk', 'Warm Ivory', '#EFE7DB', 'Festive', 'Set of 5 (S–XXL)', 5, 1, 910, 2499, '/images/editorial-ivory-kurti.jpg', '/images/hero-vips.jpg', '125 GSM Chanderi + Mulmul Inner', 'Gota Patti Ties & Tassels', '49"', 'Classic overlap Angrakha Anarkali finished with handmade gota tassels.', false, true, array['S','M','L','XL','XXL']),
    ('VIPS-STR-120', 'sindoor-maroon-modal-straight-work-kurti-vips-120', 'Sindoor Maroon Modal Straight Work Kurti', v_cat_straight, v_col_daily, 'Modal Rayon', 'Deep Maroon', '#4A0E1B', 'Office & Resort', 'Set of 5 (S–XXL)', 5, 2, 430, 1149, '/images/hero-vips.jpg', '/images/kurti-coord-mustard.jpg', '140 GSM Liva Modal', 'Minimalist Kashida Placket', '43"', 'Dependable high-margin office wear straight kurti with double-stitched seams.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-COT-121', 'patan-green-kalamkari-cotton-straight-kurti-vips-121', 'Patan Green Kalamkari Cotton Straight Kurti', v_cat_straight, v_col_daily, 'Pure Cotton', 'Emerald', '#1F5C42', 'Daily Wear', 'Set of 5 (S–XXL)', 5, 2, 395, 1049, '/images/kurti-cotton-green.jpg', '/images/editorial-ivory-kurti.jpg', '60x60 Cambric Cotton', 'Contrast Piping & Potli Buttons', '42"', 'Artisanal Kalamkari-inspired print with potli button closure.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-PTY-122', 'sitara-wine-silk-blend-party-straight-set-vips-122', 'Sitara Wine Silk-Blend Party Straight Set', v_cat_festive, v_col_party, 'Silk Blend', 'Burgundy', '#5E1124', 'Party Wear', 'Set of 5 (S–XXL)', 5, 1, 985, 2599, '/images/kurti-georgette-party.jpg', '/images/hero-vips.jpg', '140 GSM Roman Silk', 'Hand Khatli & Moti Work', '45"', 'Complete 3-piece party wear set in lustrous Roman silk.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-CRD-123', 'kesar-mustard-kaftan-sleeve-co-ord-set-vips-123', 'Kesar Mustard Kaftan-Sleeve Co-ord Set', v_cat_coords, v_col_coords, 'Muslin', 'Mustard Gold', '#C58B2B', 'Office & Resort', 'Set of 5 (S–XXL)', 5, 1, 760, 1999, '/images/kurti-coord-mustard.jpg', '/images/editorial-ivory-kurti.jpg', '115 GSM Pure Muslin', 'Zari Thread Tassel Border', '33" Top / 39" Pant', 'Relaxed resort silhouette with flared sleeves and matching trousers.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-PLS-124', 'asmaan-navy-georgette-plus-size-party-kurti-vips-124', 'Asmaan Navy Georgette Plus-Size Party Kurti', v_cat_plus, v_col_plus, 'Georgette', 'Midnight Navy', '#18243E', 'Party Wear', 'Set of 4 (3XL–6XL)', 4, 1, 890, 2299, '/images/kurti-plus-navy.jpg', '/images/kurti-georgette-party.jpg', '95 GSM Georgette + Crepe Inner', 'Tone-on-Tone Sequin Floral', '47"', 'Fluid party-wear plus-size A-line kurti with graceful drape.', false, false, array['3XL','4XL','5XL','6XL']),
    ('VIPS-FES-125', 'alankrit-ivory-zari-tissue-festive-kurti-vips-125', 'Alankrit Ivory Zari Tissue Festive Kurti', v_cat_festive, v_col_festive, 'Chanderi Silk', 'Warm Ivory', '#EFE7DB', 'Festive', 'Set of 5 (S–XXL)', 5, 1, 990, 2699, '/images/editorial-ivory-kurti.jpg', '/images/fabric-craft.jpg', '130 GSM Tissue Chanderi', 'Gold Tissue Trim & Resham', '46"', 'Lustrous ivory tissue Chanderi festive kurti for boutique displays.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-ALN-126', 'dharti-mustard-modal-flared-a-line-kurti-vips-126', 'Dharti Mustard Modal Flared A-Line Kurti', v_cat_aline, v_col_daily, 'Modal Rayon', 'Mustard Gold', '#C58B2B', 'Daily Wear', 'Set of 5 (S–XXL)', 5, 1, 485, 1299, '/images/kurti-coord-mustard.jpg', '/images/kurti-cotton-green.jpg', '140 GSM Modal Rayon', 'Tonal Thread & Brass Buttons', '45"', 'Everyday flared A-line kurti with hidden utility pocket.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-COT-127', 'suhani-emerald-indigo-mix-cotton-a-line-vips-127', 'Suhani Emerald Indigo Mix Cotton A-Line', v_cat_aline, v_col_daily, 'Pure Cotton', 'Emerald', '#1F5C42', 'Daily Wear', 'Set of 5 (M–3XL)', 5, 2, 420, 1149, '/images/kurti-cotton-green.jpg', '/images/kurti-plus-navy.jpg', '60x60 Cambric Cotton', 'Hand-Kantha Stitch Neckline', '44"', 'Comfort-first daily wear cotton A-line with artisanal kantha detailing.', false, false, array['M','L','XL','XXL','3XL']),
    ('VIPS-ANR-128', 'begum-maroon-gota-patti-festive-anarkali-vips-128', 'Begum Maroon Gota-Patti Festive Anarkali', v_cat_anarkali, v_col_festive, 'Silk Blend', 'Deep Maroon', '#4A0E1B', 'Festive', 'Set of 5 (S–XXL)', 5, 1, 1080, 2899, '/images/hero-vips.jpg', '/images/kurti-georgette-party.jpg', '145 GSM Silk Blend', 'Heavy Gota Patti & Zari Border', '50"', 'Grand 16-panel gota-patti Anarkali tailored for festive retail.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-PTY-129', 'zoya-burgundy-mirror-embellished-party-set-vips-129', 'Zoya Burgundy Mirror-Embellished Party Set', v_cat_festive, v_col_party, 'Georgette', 'Burgundy', '#5E1124', 'Party Wear', 'Set of 5 (S–XXL)', 5, 1, 1015, 2699, '/images/kurti-georgette-party.jpg', '/images/fabric-craft.jpg', '95 GSM Georgette', 'Real Glass Mirror & Zari', '45"', 'Sparkling glass-mirror embroidered party wear kurti silhouette.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-CRD-130', 'aarohi-ivory-jacquard-silk-co-ord-set-vips-130', 'Aarohi Ivory Jacquard Silk Co-ord Set', v_cat_coords, v_col_coords, 'Chanderi Silk', 'Warm Ivory', '#EFE7DB', 'Festive', 'Set of 5 (S–XXL)', 5, 1, 870, 2299, '/images/editorial-ivory-kurti.jpg', '/images/kurti-coord-mustard.jpg', '130 GSM Jacquard Chanderi', 'Self-Woven Zari Booti', '34" Top / 39" Pant', 'Festive-ready ivory jacquard co-ord set blending modern tailoring.', false, false, array['S','M','L','XL','XXL']),
    ('VIPS-PLS-131', 'meera-navy-cotton-mulmul-plus-size-tunic-vips-131', 'Meera Navy Cotton Mulmul Plus-Size Tunic', v_cat_plus, v_col_plus, 'Pure Cotton', 'Midnight Navy', '#18243E', 'Daily Wear', 'Set of 4 (3XL–6XL)', 4, 1, 525, 1399, '/images/kurti-plus-navy.jpg', '/images/editorial-ivory-kurti.jpg', '60x60 Soft Cotton', 'White Chikankari Neck Trim', '44"', 'Airy pure cotton plus-size kurti with side pockets.', false, false, array['3XL','4XL','5XL','6XL']),
    ('VIPS-STR-132', 'gulzar-maroon-muslin-foil-print-kurti-vips-132', 'Gulzar Maroon Muslin Foil-Print Kurti', v_cat_straight, v_col_party, 'Muslin', 'Deep Maroon', '#4A0E1B', 'Party Wear', 'Set of 5 (S–XXL)', 5, 1, 615, 1599, '/images/hero-vips.jpg', '/images/editorial-ivory-kurti.jpg', '115 GSM Pure Muslin', 'Antique Foil & Hand Sequins', '44"', 'Lightweight semi-festive muslin kurti with subtle antique gold foil motifs.', false, false, array['S','M','L','XL','XXL']);

  for v_prod in select * from tmp_kurti_seeds loop
    insert into public.products (
      sku, slug, name, category_id, collection_id, fabric, color, color_hex,
      occasion, pack_label, pcs_per_pack, moq_packs, base_price, mrp,
      tier_pricing, gsm, embroidery, length_inches, description, images,
      is_new_arrival, is_best_seller
    ) values (
      v_prod.sku, v_prod.slug, v_prod.name, v_prod.cat_id, v_prod.col_id,
      v_prod.fabric, v_prod.color, v_prod.color_hex, v_prod.occasion,
      v_prod.pack_label, v_prod.pcs_per_pack, v_prod.moq_packs, v_prod.base_price, v_prod.mrp,
      jsonb_build_array(
        jsonb_build_object('minQty', 6, 'maxQty', 11, 'label', '6–11 pcs', 'price', v_prod.base_price),
        jsonb_build_object('minQty', 12, 'maxQty', 49, 'label', '12–49 pcs', 'price', round(v_prod.base_price * 0.93)),
        jsonb_build_object('minQty', 50, 'maxQty', null, 'label', '50+ pcs', 'price', round(v_prod.base_price * 0.87))
      ),
      v_prod.gsm, v_prod.embroidery, v_prod.length_in, v_prod.descr,
      jsonb_build_array(v_prod.image_main, v_prod.image_alt, '/images/fabric-craft.jpg'),
      v_prod.is_new, v_prod.is_best
    )
    on conflict (sku) do nothing;

    -- Insert size variants for each product
    for v_size in select unnest(v_prod.sizes) loop
      insert into public.product_variants (
        product_id, variant_sku, size, color, fabric, stock_qty, low_stock_threshold, barcode
      )
      select
        p.id,
        v_prod.sku || '-' || v_size,
        v_size,
        v_prod.color,
        v_prod.fabric,
        45,
        15,
        '890' || substr(md5(v_prod.sku || v_size), 1, 10)
      from public.products p
      where p.sku = v_prod.sku
      on conflict (variant_sku) do nothing;
    end loop;
  end loop;
end $$;

-- 5. COUPONS, BANNERS, TESTIMONIALS & SETTINGS
insert into public.coupons (code, description, discount_type, discount_value, min_order_amount) values
  ('VIPS500', '₹500 off first wholesale order above ₹15,000', 'fixed', 500, 15000),
  ('FESTIVE5', '5% seasonal trade rebate on orders above ₹40,000', 'percentage', 5, 40000)
on conflict (code) do nothing;

insert into public.banners (slot, eyebrow, title, subtitle, image_url, cta_label, cta_url, sort_order) values
  ('hero', 'Ahmedabad B2B Wholesale House', 'Wholesale Kurtis, Crafted in Ahmedabad.', 'Direct factory-to-boutique collections in pure cotton, modal rayon, georgette, and festive silk blends.', '/images/hero-vips.jpg', 'Explore Trade Catalog', '/shop', 1)
on conflict do nothing;

insert into public.testimonials (author_name, store_name, city, quote, sort_order) values
  ('Meera Shah', 'Vastra Couture Studio', 'Surat', 'VIPS India has completely stabilized our festive margin. Their Chanderi and Zardozi finish rivals designer labels at true Ahmedabad factory rates.', 1),
  ('Rajeshwari Nair', 'Kaveri Ethnic Emporium', 'Kochi', 'The 3XL–6XL Plus Size line sells out within ten days of arrival. Consistent sizing and zero color-bleed complaints.', 2),
  ('Harshvardhan Bansal', 'Bansal Silk & Kurtis', 'Jaipur', 'From video-call fabric previews to same-week VRL transport LR delivery, their wholesale desk feels effortless.', 3)
on conflict do nothing;

insert into public.settings (key, value, is_public) values
  ('company_profile', '{"name":"VIPS India Apparel Pvt. Ltd.","gstin":"24AABCB9412K1Z8","address":"402, Textile Trade Tower, Maskati Market, Kalupur, Ahmedabad - 380002, Gujarat","phone":"+91 93744 42511","email":"wholesale@vipsindia.com"}'::jsonb, true),
  ('shipping_rules', '{"dispatch_hours":"24-48","free_transport_above":50000,"transporters":["VRL Logistics","TCI Express","SafeExpress","Delhivery B2B","Trackon"]}'::jsonb, true)
on conflict (key) do update set value = excluded.value;

-- 6. STORAGE BUCKETS (Run in Supabase SQL Editor)
insert into storage.buckets (id, name, public) values
  ('product-media', 'product-media', true),
  ('shop-verifications', 'shop-verifications', false),
  ('invoices', 'invoices', false)
on conflict (id) do nothing;
