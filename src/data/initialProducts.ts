import { CategoryInfo, CustomerReview, Product } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'leather',
    name: 'Leather Jackets',
    tagline: 'Hand-burnished Italian calfskin & antique copper accents',
    image: '/src/assets/images/velora_leather_jacket_1798540104151.jpg',
    itemCount: 4,
  },
  {
    id: 'puffer',
    name: 'Puffer Jackets',
    tagline: 'Ultra-light 800-fill goose down & diamond quilted shell',
    image: '/src/assets/images/velora_puffer_jacket_1798540104056.jpg',
    itemCount: 3,
  },
  {
    id: 'varsity',
    name: 'Varsity Jackets',
    tagline: 'Heavyweight Melton wool, supple leather sleeves & crown crest',
    image: '/assets/varsity-jacket-card.png',
    highlight: true,
    itemCount: 4,
  },
  {
    id: 'denim',
    name: 'Denim Jackets',
    tagline: '14oz Kurabo Japanese selvedge denim with sherpa thermal collar',
    image: '/src/assets/images/velora_denim_jacket_1798540105144.jpg',
    itemCount: 3,
  },
  {
    id: 'hooded',
    name: 'Hooded Jackets',
    tagline: 'Heavyweight polar sherpa fleece & weather-shield storm placket',
    image: '/src/assets/images/velora_hooded_jacket_1798540105113.jpg',
    itemCount: 3,
  },
  {
    id: 'coat',
    name: 'Winter Coats',
    tagline: 'Double-breasted Italian cashmere wool & tailored peak lapels',
    image: '/src/assets/images/velora_winter_coat_1798540105930.jpg',
    itemCount: 3,
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'velora-varsity-heritage',
    name: 'The Heritage Crest Varsity Bomber',
    category: 'varsity',
    categoryLabel: 'Varsity Jackets',
    price: 18500,
    originalPrice: 24000,
    discountPercent: 23,
    rating: 4.95,
    reviewsCount: 342,
    image: '/assets/varsity-jacket-card.png',
    gallery: [
      '/assets/varsity-jacket-card.png',
      '/src/assets/images/velora_leather_jacket_1798540104151.jpg',
    ],
    badge: 'Signature Best Seller',
    isTrending: true,
    isBestSeller: true,
    isMostPopular: true,
    description: 'The defining statement of Velora’s 2026 collection. Crafted from high-density 24oz Melton wool body with supple off-white calfskin leather sleeves, finished with our hand-embroidered copper metallic "V" crest and custom antique snap closures.',
    story: 'Inspired by transatlantic varsity heritage and refined with European tailoring, this jacket represents over 40 hours of artisanal needlework and hand-cut leather paneling.',
    features: [
      '24oz Melton Virgin Wool Body & Italian Nappa Leather Sleeves',
      'Hand-embroidered Chenille Copper Monogram Crest',
      'Heavy-gauge Striped Rib-knit Hem, Cuffs and Collar',
      'Quilted Silky Bemberg Viscose Lining for effortless slip-on comfort',
      'Internal Concealed Passport & Smartphone Pockets'
    ],
    material: '80% Virgin Wool, 20% Cashmere Blend with 100% Calfskin Sleeves',
    lining: '100% Bemberg Cupro Satin Lining',
    hardware: 'Custom Antiqued Burnt Copper Snaps',
    fit: 'Tailored athletic silhouette; true to European size',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Deep Teal & Cream', hex: '#082C2E' },
      { name: 'Burnt Copper & Ivory', hex: '#B96F48' },
      { name: 'Midnight Charcoal & White', hex: '#111719' }
    ],
    inStock: true,
    stockCount: 14
  },
  {
    id: 'velora-calfskin-biker',
    name: 'The Royal Italian Calfskin Biker',
    category: 'leather',
    categoryLabel: 'Leather Jackets',
    price: 26500,
    originalPrice: 35000,
    discountPercent: 24,
    rating: 4.98,
    reviewsCount: 289,
    image: '/src/assets/images/velora_leather_jacket_1798540104151.jpg',
    gallery: [
      '/src/assets/images/velora_leather_jacket_1798540104151.jpg',
      '/src/assets/images/velora_winter_coat_1798540105930.jpg'
    ],
    badge: 'Masterpiece Atelier',
    isTrending: true,
    isExclusive: true,
    description: 'An iconic motorcycle biker jacket constructed from full-grain vegetable-tanned Italian calfskin leather. Features heavy asymmetric copper zippers, adjustable roller buckle waist belt, and deep action-back shoulder pleats.',
    story: 'Hand-burnished at our artisan workshop using natural plant tannins, creating a rich patina that deepens and molds uniquely to your body year after year.',
    features: [
      '1.2mm Full-Grain Vegetable-Tanned Tuscan Calfskin',
      'Heavy #10 Industrial Burnt Copper Teeth Zippers',
      'Bi-swing Action Back for complete driving freedom',
      'Snap-down Lapels and Collar with Velvet-lined Pockets',
      'Includes Velvet Velora Garment Bag & Wooden Hanger'
    ],
    material: '100% Full-Grain Tuscan Calfskin Leather',
    lining: 'Breathable Cotton Twill with Satin Sleeve Liners',
    hardware: 'Forged Antique Burnt Copper Zippers & Rivets',
    fit: 'Slim European Biker Cut; order one size up for layering',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Obsidian Black', hex: '#111719' },
      { name: 'Tuscan Cognac', hex: '#B96F48' },
      { name: 'Dark Teal Smoke', hex: '#082C2E' }
    ],
    inStock: true,
    stockCount: 8
  },
  {
    id: 'velora-alpine-puffer',
    name: 'The Alpine Diamond-Quilt Down Puffer',
    category: 'puffer',
    categoryLabel: 'Puffer Jackets',
    price: 19800,
    originalPrice: 25500,
    discountPercent: 22,
    rating: 4.92,
    reviewsCount: 194,
    image: '/src/assets/images/velora_puffer_jacket_1798540104056.jpg',
    gallery: [
      '/src/assets/images/velora_puffer_jacket_1798540104056.jpg',
      '/src/assets/images/velora_hooded_jacket_1798540105113.jpg'
    ],
    badge: 'Thermal Comfort',
    isNewArrival: true,
    isBestSeller: true,
    description: 'Engineered for sub-zero alpine elegance. Filled with 800-fill power responsibly sourced white goose down encased in a matte micro-ripstop shell with custom diamond baffle quilting and a plush high thermal funnel neck.',
    story: 'Designed in Switzerland and tailored with seamless aerodynamic baffles, delivering cloud-like warmth with zero bulk.',
    features: [
      '800-Fill Power RDS Certified White Goose Down',
      'Water-Repellent DWR Coated Matte Japanese Nylon',
      'Thermal Fleece-lined Handwarmer Pockets',
      'Concealed Storm Cuff Wind Seals at wrists',
      'Two-way YKK Burnt Copper Metaluxe Center Zipper'
    ],
    material: 'Matte Hydrophobic Japanese Micro-Ripstop Nylon',
    lining: '90% White Goose Down, 10% Feathers',
    hardware: 'Burnt Copper YKK Metaluxe Zippers',
    fit: 'Modern regular fit; designed to layer over heavy knitwear',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Ivory', hex: '#F4EBDD' },
      { name: 'Deep Teal', hex: '#082C2E' },
      { name: 'Burnt Copper', hex: '#B96F48' }
    ],
    inStock: true,
    stockCount: 19
  },
  {
    id: 'velora-selvedge-trucker',
    name: 'The Artisan Selvedge Sherpa Trucker',
    category: 'denim',
    categoryLabel: 'Denim Jackets',
    price: 15900,
    originalPrice: 21000,
    discountPercent: 24,
    rating: 4.88,
    reviewsCount: 167,
    image: '/src/assets/images/velora_denim_jacket_1798540105144.jpg',
    gallery: [
      '/src/assets/images/velora_denim_jacket_1798540105144.jpg',
      '/src/assets/images/velora_leather_jacket_1798540104151.jpg'
    ],
    badge: 'Japanese Denim',
    isTrending: true,
    description: 'Woven on vintage shuttle looms from 14.5oz Kurabo raw indigo denim. Lined with ultra-soft high-pile Australian merino shearling for timeless rugged warmth, accented with custom shank copper buttons.',
    story: 'Every pair of jeans and jacket tells a journey; this selvedge denim will age gracefully with personal whiskers, fades, and honeycombs over years of wear.',
    features: [
      '14.5oz Kurabo Mills Raw Japanese Indigo Selvedge Denim',
      'Merino Sherpa Fleece Collar & Torso Thermal Lining',
      'Double-Needle Tobacco Contrast Stitching',
      'Dual Chest Flap Pockets with Hidden Welt Hand Pockets',
      'Custom Stamped Velora Burnt Copper Shank Buttons'
    ],
    material: '100% Cotton Selvedge Denim',
    lining: 'High-pile Wool-blend Sherpa Fleece',
    hardware: 'Forged Copper Shank Buttons',
    fit: 'Classic trucker cut, resting at natural hip',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Deep Indigo Stone', hex: '#1C3144' },
      { name: 'Faded Vintage Teal', hex: '#082C2E' },
      { name: 'Charcoal Wash', hex: '#2B2D42' }
    ],
    inStock: true,
    stockCount: 11
  },
  {
    id: 'velora-sherpa-hooded',
    name: 'The Polar Summit Sherpa Hooded Jacket',
    category: 'hooded',
    categoryLabel: 'Hooded Jackets',
    price: 16500,
    originalPrice: 22000,
    discountPercent: 25,
    rating: 4.91,
    reviewsCount: 145,
    image: '/src/assets/images/velora_hooded_jacket_1798540105113.jpg',
    gallery: [
      '/src/assets/images/velora_hooded_jacket_1798540105113.jpg',
      '/src/assets/images/velora_puffer_jacket_1798540104056.jpg'
    ],
    badge: 'Cozy Luxury',
    isNewArrival: true,
    description: 'An exceptionally soft, heavyweight 420gsm deep-pile sherpa fleece jacket featuring a structured storm-flap hood, burnt copper zipper hardware, and reinforced weather-resistant nylon shoulder accents.',
    story: 'Crafted for relaxed weekend luxury, chilly mountain retreats, and urban winter strolls without sacrificing sartorial elegance.',
    features: [
      '420gsm Heavyweight Double-sided Teddy Sherpa Fleece',
      'Insulated 3-panel Ergonomic Hood with Drawstrings',
      'Heavy-duty Two-way Front Zip with Wind Protection Placket',
      'Reinforced Elbow & Shoulder Abrasion Panels',
      'Elasticized Ribbed Hem and Storm Cuffs'
    ],
    material: '100% Recycled Deep-Pile Sherpa Fleece with Nylon Taslan trims',
    lining: 'Breathable Wind-stop Mesh Lining',
    hardware: 'Velora Engraved Copper Pulls',
    fit: 'Relaxed contemporary silhouette',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Cream Sherpa', hex: '#F4EBDD' },
      { name: 'Forest Teal', hex: '#082C2E' },
      { name: 'Burnt Ochre', hex: '#B96F48' }
    ],
    inStock: true,
    stockCount: 22
  },
  {
    id: 'velora-cashmere-overcoat',
    name: 'The Milano Double-Breasted Cashmere Overcoat',
    category: 'coat',
    categoryLabel: 'Winter Coats',
    price: 32000,
    originalPrice: 42000,
    discountPercent: 24,
    rating: 4.99,
    reviewsCount: 215,
    image: '/src/assets/images/velora_winter_coat_1798540105930.jpg',
    gallery: [
      '/src/assets/images/velora_winter_coat_1798540105930.jpg',
      '/src/assets/images/velora_leather_jacket_1798540104151.jpg'
    ],
    badge: 'Haute Couture',
    isExclusive: true,
    isBestSeller: true,
    description: 'The pinnacle of bespoke outerwear. Hand-tailored in an unstructured Italian drape from 650gsm pure double-faced cashmere and virgin wool blend. Features 6-on-2 button stance, wide peaked lapels, and deep ticket pocket.',
    story: 'Commissioned from an exclusive Biella woolen mill, this coat is the epitome of quiet luxury worn by discerning gentlemen and tastemakers worldwide.',
    features: [
      '650gsm Italian Double-Faced Cashmere & Extra-Fine Merino Wool',
      'Hand-stitched Pick-stitching along Lapel and Flaps',
      'Deep Center Back Vent for grace in motion',
      'Natural Genuine Horn Buttons with Copper Thread Shank',
      'Internal Bespoke Tailor Label with Serialized Number'
    ],
    material: '30% Mongolian Cashmere, 70% Super 130s Merino Wool',
    lining: '100% Pure Silk Habotai Lining',
    hardware: 'Hand-carved Water Buffalo Horn Buttons',
    fit: 'Tailored Sartorial Coat; fits comfortably over suits and knitwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Charcoal Midnight', hex: '#111719' },
      { name: 'Regal Dark Teal', hex: '#082C2E' },
      { name: 'Camel Warm Ivory', hex: '#D69A72' }
    ],
    inStock: true,
    stockCount: 6
  },
  {
    id: 'velora-aviator-shearling',
    name: 'The Cambridge B3 Aviator Shearling Jacket',
    category: 'leather',
    categoryLabel: 'Leather Jackets',
    price: 38500,
    originalPrice: 48000,
    discountPercent: 20,
    rating: 4.97,
    reviewsCount: 112,
    image: '/src/assets/images/velora_leather_jacket_1798540104151.jpg',
    gallery: [
      '/src/assets/images/velora_leather_jacket_1798540104151.jpg'
    ],
    badge: 'Heritage Aviator',
    isTrending: true,
    description: 'A genuine RAF pilot jacket reconstructed with premium sheepskin leather, thick 20mm curly shearling wool interior, dual throat buckle straps, and antique copper waist adjustments.',
    story: 'Faithful to WWII aviator heritage while tuned with modern slim lines for unmatched protection against severe winter gales.',
    features: [
      '100% Genuine Spanish Lamb Shearling with Napped Leather Exterior',
      'Full 20mm Thick Natural Shearling Insulation',
      'Twin Collar Buckle Belts for High-wind Standup Protection',
      'Heavy-duty Antique Copper Center Zipper'
    ],
    material: '100% Spanish Lambskin Shearling',
    lining: 'Natural Lambswool Fleece',
    hardware: 'Cast Copper Roller Buckles',
    fit: 'Rugged classic aviation fit',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Distressed Burnt Copper', hex: '#B96F48' },
      { name: 'Dark Teal Suede', hex: '#082C2E' }
    ],
    inStock: true,
    stockCount: 5
  },
  {
    id: 'velora-monogram-varsity-black',
    name: 'The Midnight Monogram Varsity Jacket',
    category: 'varsity',
    categoryLabel: 'Varsity Jackets',
    price: 17800,
    originalPrice: 22500,
    discountPercent: 21,
    rating: 4.93,
    reviewsCount: 178,
    image: '/assets/varsity-jacket-card.png',
    gallery: [
      '/assets/varsity-jacket-card.png'
    ],
    badge: 'Limited Run',
    isNewArrival: true,
    description: 'Black-on-black luxury statement varsity jacket. Features fine textured wool, supple pebble-grain leather trims, and tonal copper embroidery celebrating the founding year of Velora.',
    story: 'Created for late-night city encounters, rooftop lounges, and gallery openings where subtle details speak louder than shouting logos.',
    features: [
      'Dense Melton Wool with Matte Leather Contrast Welts',
      'Micro-fiber Insulated Diamond Quilted Interior',
      'Tonal Copper Chenille Crown Crest on Chest and Back',
      'Ribbed Collar and Hem with Subtle Copper Lurex Stripe'
    ],
    material: '85% Wool, 15% Polyamide, Top-grain Leather trims',
    lining: 'Viscose Satin with Polyfill insulation',
    hardware: 'Matte Charcoal & Copper Snap Buttons',
    fit: 'Modern regular fit',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Midnight Charcoal', hex: '#111719' },
      { name: 'Dark Teal & Copper', hex: '#082C2E' }
    ],
    inStock: true,
    stockCount: 16
  }
];

export const REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Hamza Khan',
    location: 'Lahore, Pakistan',
    rating: 5,
    date: '2 weeks ago',
    jacketPurchased: 'The Heritage Crest Varsity Bomber',
    comment: 'The craftsmanship on the leather sleeves and the copper embroidery is unmatched. I’ve owned luxury jackets from European brands that cost triple, and Velora exceeds them in weight and stitch density.',
    verified: true,
  },
  {
    id: 'rev-2',
    author: 'Ayesha Tariq',
    location: 'Karachi, Pakistan',
    rating: 5,
    date: '1 month ago',
    jacketPurchased: 'The Alpine Diamond-Quilt Down Puffer',
    comment: 'Ordered for our trip to Hunza and northern peaks. Kept me incredibly warm at -7°C and looks gorgeous in photos. The warm ivory color with copper zip accents is pure high fashion.',
    verified: true,
  },
  {
    id: 'rev-3',
    author: 'Zainab Rehman',
    location: 'Islamabad, Pakistan',
    rating: 5,
    date: '3 weeks ago',
    jacketPurchased: 'The Royal Italian Calfskin Biker',
    comment: 'The scent of genuine full-grain leather when unboxing the luxury garment bag was intoxicating. Fits like it was tailor-made for me. Free express delivery arrived in 48 hours!',
    verified: true,
  },
  {
    id: 'rev-4',
    author: 'Bilal Farooq',
    location: 'Peshawar, Pakistan',
    rating: 5,
    date: 'Just recently',
    jacketPurchased: 'The Milano Double-Breasted Cashmere Overcoat',
    comment: 'Phenomenal silhouette! The cashmere drape feels heavenly. Cash on Delivery was seamless and customer support on WhatsApp was prompt and helpful.',
    verified: true,
  }
];
