// Healthy Living — seed script (run: bun prisma/seed.ts)
import { PrismaClient } from '@prisma/client'
import { scryptSync, randomBytes } from 'crypto'

const prisma = new PrismaClient()

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex')
  const hash = scryptSync(password, salt, 64).toString('hex')
  return `${salt}:${hash}`
}

const products = [
  {
    slug: 'shea-butter-vanilla',
    name: 'Shea Butter Body Cream — Vanilla',
    category: 'body',
    variant: 'Vanilla',
    tagline: 'Anti-aging, anti-oxidant moisturizer',
    description:
      'A rich, natural cream to deeply nourish and care for your skin. Blended with shea butter for face, hands and body, with a warm vanilla finish. Helps reduce fine lines for soft, smooth, youthful skin.',
    price: 900,
    size: '200ml',
    image: '/products/shea-butter-vanilla/hero.webp',
    imageAlt: '/products/shea-butter-vanilla/alt.webp',
    poster: '/products/shea-butter-vanilla/poster.webp',
    label3d: '/products/shea-butter-vanilla/label.webp',
    shape: 'bottle',
    capColor: '#F4F3EF',
    accent: '#A11D2B',
    specs: JSON.stringify([
      'Your Health Is Your Wealth',
      'ANTI-AGING: Helps reduce fine lines and wrinkles for youthful skin',
      'ANTI-OXIDANT: Helps protect skin from environmental damage',
      'MOISTURIZER: Deeply hydrates and nourishes for soft, smooth skin',
      'A rich, natural brand to deeply nourish & care for your skin',
      'For Face, Hands & Body',
    ]),
    packaging:
      'White bottle and flip-top cap, red label with vanilla orchid and pods art, yellow VANILLA ribbon, blue tagline banner',
    badge: 'Bestseller',
    featured: true,
    sortOrder: 1,
  },
  {
    slug: 'shea-butter-fruit-burst',
    name: 'Shea Butter Body Cream — Fruit Burst',
    category: 'body',
    variant: 'Fruit Burst',
    tagline: 'Anti-aging, anti-oxidant moisturizer',
    description:
      'The nourishing power of shea butter with a fruity burst. A rich, natural cream for face, hands and body that deeply hydrates, protects and smooths your skin every day.',
    price: 900,
    size: '200ml',
    image: '/products/shea-butter-fruit-burst/hero.webp',
    poster: '/products/shea-butter-fruit-burst/poster.webp',
    label3d: '/products/shea-butter-fruit-burst/label.webp',
    shape: 'bottle',
    capColor: '#F4F3EF',
    accent: '#3D63CF',
    specs: JSON.stringify([
      'Your Health Is Your Wealth',
      'ANTI-AGING / ANTI-OXIDANT / MOISTURIZER',
      'A rich, natural brand to deeply nourish & care for your skin',
      'For Face, Hands & Body',
    ]),
    packaging:
      'White bottle and flip-top cap, blue label with shea nuts and butter art, blue FRUIT BURST ribbon',
    featured: true,
    sortOrder: 2,
  },
  {
    slug: 'acne-spots',
    name: 'Acne & Spots Body Cream',
    category: 'skincare',
    variant: null,
    tagline: 'Fights acne & reduces spots',
    description:
      'A targeted body cream that fights acne and reduces spots while soothing and calming the skin. Promotes healthier, clearer-looking skin with consistent use.',
    price: 800,
    size: '100ml',
    image: '/products/acne-spots/hero.webp',
    poster: '/products/acne-spots/poster.webp',
    label3d: '/products/acne-spots/label.webp',
    shape: 'bottle',
    capColor: '#2A63D6',
    accent: '#2E8B3D',
    specs: JSON.stringify(['Fights Acne & Reduces Spots', 'Soothes & Calms The Skin', 'Promotes Healthier Skin']),
    packaging: 'White bottle, blue flip-top cap, green and red swoosh label',
    featured: false,
    sortOrder: 3,
  },
  {
    slug: 'baby-oil',
    name: 'Moisturizing Body Oil for Babies & Adults',
    category: 'body',
    variant: 'Almond Oil & Mint',
    tagline: 'Gentle nourishing body oil',
    description:
      'A gentle nourishing body oil with almond oil and mint — for babies and adults alike. Lightweight, hypoallergenic and safe: a protective barrier that locks in hydration. Also beautiful as a massage, face, hands, body and beard oil.',
    price: 250,
    size: '100ml',
    image: '/products/baby-oil/hero.webp',
    poster: '/products/baby-oil/poster.webp',
    label3d: '/products/baby-oil/label.webp',
    shape: 'bottle',
    capColor: '#A52A96',
    accent: '#B0449A',
    specs: JSON.stringify([
      'With Almond Oil and Mint',
      'GENTLE: Highly moisturizing and hypoallergenic',
      'MILD: Lightweight for all skin types',
      'SAFE: A protective barrier to lock in hydration',
      'Nourishes · Protects · Softens',
    ]),
    packaging: 'Clear bottle, magenta flip-top cap, pink-to-lilac label with almond and mint art and a family photo',
    badge: 'Family favourite',
    featured: true,
    sortOrder: 4,
  },
  {
    slug: 'sunscreen',
    name: 'Sunscreen SPF 50 for Face & Body',
    category: 'sun',
    variant: 'SPF 50',
    tagline: 'Broad spectrum UVB/UVA protection',
    description:
      'Broad spectrum SPF 50 sunscreen for face and body. A moisturizing formula that blends seamlessly into skin with a lightweight, non-greasy feel — and does not leave a white cast.',
    price: 800,
    size: '100ml',
    image: '/products/sunscreen/hero.webp',
    poster: '/products/sunscreen/poster.webp',
    label3d: '/products/sunscreen/label.webp',
    shape: 'bottle',
    capColor: '#E8691A',
    accent: '#E0861A',
    specs: JSON.stringify([
      'SPF 50',
      'UVB / UVA SUNSCREEN',
      'BROAD SPECTRUM PROTECTION',
      'MOISTURIZING FORMULAR',
      'NON-GREASY & LIGHTWEIGHT',
      'DOES NOT LEAVE WHITE CAST',
      'Blends seamlessly into skin with a lightweight, non-greasy feel',
    ]),
    packaging: 'White bottle, orange flip-top cap, yellow label with shield and sun SPF 50 badge',
    badge: 'SPF 50',
    featured: true,
    sortOrder: 5,
  },
  {
    slug: 'shampoo-2in1',
    name: '2 in 1 Moisturizing Shampoo with Conditioner',
    category: 'hair',
    variant: 'Aloe Vera',
    tagline: 'Shampoo & conditioner in one',
    description:
      'A combination of hair shampoo and conditioner, enriched with aloe vera. Cleanses and moisturizes in a single wash, leaving hair soft, manageable and refreshed.',
    price: 500,
    size: '500ml',
    image: '/products/shampoo-2in1/hero.webp',
    poster: '/products/shampoo-2in1/poster.webp',
    label3d: '/products/shampoo-2in1/label.webp',
    shape: 'bottle',
    capColor: '#3F9A22',
    accent: '#3A8A1C',
    specs: JSON.stringify(['With Aloe Vera', 'A Combination of Hair Shampoo & Conditioner']),
    packaging: 'White bottle, green flip-top cap, white label with gold rule and gold swoosh, aloe vera art',
    featured: true,
    sortOrder: 6,
  },
  {
    slug: 'hair-food',
    name: 'Hair Food Anti-Dandruff Hair Pomade',
    category: 'hair',
    variant: 'Mint, Rosemary & Vitamin E',
    tagline: 'Anti-dandruff hair pomade',
    description:
      'Anti-dandruff hair pomade with mint, rosemary and vitamin E. Nourishes the scalp and hair to help keep flakes away and hair looking healthy, full and glossy.',
    price: 500,
    size: null,
    image: '/products/hair-food/hero.webp',
    poster: '/products/hair-food/poster.webp',
    label3d: '/products/hair-food/label.webp',
    shape: 'jar',
    capColor: '#F0B90C',
    accent: '#E6A817',
    specs: JSON.stringify(['With Mint, Rosemary & Vitamin E']),
    packaging: 'White jar, yellow screw lid, yellow-to-orange label with hair-strand icons and round logo badge',
    featured: false,
    sortOrder: 7,
  },
  {
    slug: 'lip-balm-mint',
    name: 'Fresh Lips Lip Balm — Mint',
    category: 'lips',
    variant: 'Mint',
    tagline: 'Fresh Lips',
    description:
      'Fresh Lips mint lip balm keeps lips soft, smooth and refreshed with a cool mint finish. A pocket-friendly everyday essential.',
    price: 350,
    size: 'NET WT. 5g',
    image: '/products/lip-balm-mint/hero.webp',
    poster: '/products/lip-balm-mint/poster.webp',
    label3d: '/products/lip-balm-mint/label.webp',
    shape: 'tube',
    capColor: '#F4F3EF',
    accent: '#3DA02A',
    specs: JSON.stringify(['Fresh Lips', 'Lip Balm · Mint']),
    packaging: 'White stick tube and cap, green label with red MINT text',
    featured: false,
    sortOrder: 8,
  },
  {
    slug: 'lip-balm-vanilla',
    name: 'Fresh Lips Lip Balm — Vanilla',
    category: 'lips',
    variant: 'Vanilla',
    tagline: 'Fresh Lips',
    description:
      'Fresh Lips vanilla lip balm comforts and softens lips with a gentle vanilla finish. A pocket-friendly everyday essential.',
    price: 350,
    size: 'NET WT. 5g',
    image: '/products/lip-balm-vanilla/hero.webp',
    poster: '/products/lip-balm-vanilla/poster.webp',
    label3d: '/products/lip-balm-vanilla/label.webp',
    shape: 'tube',
    capColor: '#F4F3EF',
    accent: '#2A35A8',
    specs: JSON.stringify(['Fresh Lips', 'Lip Balm · Vanilla', 'NET WT. 5g']),
    packaging: 'White stick tube and cap, blue label with red VANILLA text',
    featured: false,
    sortOrder: 9,
  },
  {
    slug: 'pads-medium',
    name: 'Super Sanitary Pads — Medium',
    category: 'hygiene',
    variant: 'Normal Flow · Day Use',
    tagline: 'Breathable cotton, 8 ultra thin pads',
    description:
      'Breathable cotton super sanitary pads — 8 ultra thin pads, 290mm medium with wings, for normal flow or day use. With active oxygen, negative ion and Far-IR layers. Choose freedom.',
    price: 200,
    size: '8 pads · 290mm medium with wings',
    image: '/products/pads-medium/hero.webp',
    poster: '/products/pads-medium/poster.webp',
    label3d: '/products/pads-medium/label.webp',
    shape: 'pack',
    capColor: '#F4F3EF',
    accent: '#2F4BB0',
    specs: JSON.stringify([
      'Active Oxygen & Negative Ion & Far-IR',
      'Choose Freedom',
      'Normal Flow or Day Use',
      '290mm - medium with wings',
      '8 Ultra Thin Cotton Sanitary Pads',
    ]),
    packaging: 'Flow-wrap pack, blue wave artwork, white flowers, red OPEN HERE seal',
    featured: false,
    sortOrder: 10,
  },
  {
    slug: 'pads-maxi',
    name: 'Super Sanitary Pads — Maxi',
    category: 'hygiene',
    variant: 'Heavy Flow · Night Use',
    tagline: 'Breathable cotton, 8 ultra thin pads',
    description:
      'Breathable cotton super sanitary pads — 8 ultra thin pads, 320mm large with wings, for heavy flow or night use. With active oxygen, negative ion and Far-IR layers. Choose freedom.',
    price: 200,
    size: '8 pads · 320mm large with wings',
    image: '/products/pads-maxi/hero.webp',
    poster: '/products/pads-maxi/poster.webp',
    label3d: '/products/pads-maxi/label.webp',
    shape: 'pack',
    capColor: '#F4F3EF',
    accent: '#B0449A',
    specs: JSON.stringify([
      'Active Oxygen & Negative Ion & Far-IR',
      'Choose Freedom',
      'Heavy Flow or Night Use',
      '320mm - Large with wings',
      '8 Ultra Thin Cotton Sanitary Pads',
    ]),
    packaging: 'Flow-wrap pack, pink and magenta wave artwork, white flowers, magenta OPEN HERE seal',
    featured: false,
    sortOrder: 11,
  },
]

async function main() {
  console.log('Seeding Healthy Living…')

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: { ...p, specs: p.specs },
      create: { ...p, stock: 50 },
    })
  }
  console.log(`✔ ${products.length} products`)

  const settings: Record<string, string> = {
    whatsapp_number: process.env.WHATSAPP_NUMBER ?? '',
    store_email: 'healthy-living@me.pazi.ai',
    store_location: 'Nairobi, Kenya',
    delivery_fee: '200',
    delivery_note: 'Standard courier delivery within Kenya.',
    allow_cod: 'true',
    allow_mpesa: 'true',
    hero_headline: 'YOUR HEALTH. YOUR BEAUTY. YOUR LIVING.',
    hero_sub: 'Discover everyday essentials crafted to nourish, protect and enhance your lifestyle.',
  }
  for (const [key, value] of Object.entries(settings)) {
    await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } })
  }
  console.log('✔ settings')

  const adminUsername = process.env.ADMIN_USERNAME ?? 'admin'
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'HealthyLiving#2025'
  const existing = await prisma.adminUser.findUnique({ where: { username: adminUsername } })
  if (!existing) {
    await prisma.adminUser.create({
      data: { username: adminUsername, passwordHash: hashPassword(adminPassword), role: 'owner' },
    })
    console.log(`✔ admin user "${adminUsername}" created (change the password from the dashboard)`)
  } else {
    console.log('• admin user already exists')
  }

  console.log('Done.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
