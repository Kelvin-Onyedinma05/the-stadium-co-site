export type Size = 'S' | 'M' | 'L' | 'XL' | 'XXL'

export type CategoryId = 'all' | 'full-sets' | 'outerwear' | 'tees' | 'headwear'

export interface AddOn {
  name: string
  price: number
  compareAt: number
}

export interface SizeStock {
  size: Size
  stock: number
}

export interface Product {
  id: string
  name: string
  price: number
  compareAt?: number
  tag: string
  tagTone: 'red' | 'ink'
  categories: CategoryId[]
  image: string
  colorway: string
  blurb: string
  details: string[]
  specs: string[]
  sizes: SizeStock[]
  addOn: AddOn
}

export const SIZES: Size[] = ['S', 'M', 'L', 'XL', 'XXL']

/** The 460px-wide companion of a product image, used for small card/line thumbnails. */
export const smallImage = (src: string) => src.replace(/\.webp$/, '-sm.webp')

export const FILTERS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Drops' },
  { id: 'full-sets', label: 'Full Sets' },
  { id: 'outerwear', label: 'Jackets & Hoodies' },
  { id: 'tees', label: 'Tees & Shorts' },
  { id: 'headwear', label: 'Headwear' },
]

export const NAV_FILTERS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Drops' },
  { id: 'full-sets', label: 'Full Sets' },
  { id: 'outerwear', label: 'Outerwear' },
  { id: 'tees', label: 'Tees & Bottoms' },
  { id: 'headwear', label: 'Headwear' },
]

export const PRODUCTS: Product[] = [
  {
    id: 'inferno-tracksuit',
    name: 'Inferno Globe Flame Zip Tracksuit',
    price: 165,
    tag: 'BESTSELLER',
    tagTone: 'red',
    categories: ['full-sets', 'outerwear'],
    image: '/images/inferno-tracksuit.webp',
    colorway: 'Scarlet / Solar Yellow',
    blurb:
      'Vibrant scarlet zip hoodie with hand-drawn flame graphics, cut to a boxy fit and paired with flared sweats that stack clean over any sneaker.',
    details: [
      'Full zip hoodie + flared sweatpants, sold as a set',
      'Screen-printed flame graphic across the hoodie chest',
      'Double-lined hood, matte metal zip, kangaroo pocket',
      'Elastic waist with internal drawcord on the pants',
    ],
    specs: ['400 GSM heavyweight fleece', '80% cotton / 20% poly', 'Garment washed for a soft hand-feel'],
    sizes: [
      { size: 'S', stock: 6 },
      { size: 'M', stock: 3 },
      { size: 'L', stock: 11 },
      { size: 'XL', stock: 7 },
      { size: 'XXL', stock: 2 },
    ],
    addOn: { name: 'Matching flame beanie', price: 32, compareAt: 45 },
  },
  {
    id: 'studded-varsity',
    name: 'American Legend Studded Varsity Jacket',
    price: 220,
    tag: 'LIMITED DROP',
    tagTone: 'ink',
    categories: ['outerwear'],
    image: '/images/studded-varsity.webp',
    colorway: 'Jet Black / Bone',
    blurb:
      'Faux-leather bomber with a hand-set studded collar, chenille letter patch and contrast ribbed trim. Heavy, structured, and built to be the loudest thing in the room.',
    details: [
      'Buttery black faux leather with quilted satin lining',
      'Hand-set metal studs across the collar',
      'Chenille varsity patch, chain-stitched to the chest',
      'Striped rib collar, cuffs and hem',
    ],
    specs: ['Heavyweight PU leather shell', 'Satin quilted lining', 'Snap-front closure, dual welt pockets'],
    sizes: [
      { size: 'S', stock: 4 },
      { size: 'M', stock: 5 },
      { size: 'L', stock: 2 },
      { size: 'XL', stock: 3 },
      { size: 'XXL', stock: 1 },
    ],
    addOn: { name: 'S2E heavyweight boxy tee', price: 42, compareAt: 60 },
  },
  {
    id: 'crimson-cross-hoodie',
    name: 'Crimson Cross Distressed Hoodie',
    price: 110,
    tag: 'NEW ARRIVAL',
    tagTone: 'red',
    categories: ['outerwear'],
    image: '/images/crimson-cross-hoodie.webp',
    colorway: 'Washed Heather Grey',
    blurb:
      'Acid-washed heather fleece with a cracked crimson cross print and hand-frayed edges. The everyday layer that still looks like it came off a tour bus.',
    details: [
      'Oversized boxy fit with dropped shoulder seams',
      'Distressed crimson cross screen print',
      'Raw, hand-frayed hem and cuffs',
      'Double-lined hood with flat drawcords',
    ],
    specs: ['430 GSM brushed cotton fleece', '100% cotton', 'Enzyme-washed vintage finish'],
    sizes: [
      { size: 'S', stock: 9 },
      { size: 'M', stock: 12 },
      { size: 'L', stock: 3 },
      { size: 'XL', stock: 8 },
      { size: 'XXL', stock: 4 },
    ],
    addOn: { name: 'Raw-hem fleece sweatshort', price: 52, compareAt: 70 },
  },
  {
    id: 'gradient-set',
    name: 'Only The Strong Survive Gradient Set',
    price: 155,
    tag: 'FULL SET',
    tagTone: 'ink',
    categories: ['full-sets', 'tees'],
    image: '/images/gradient-set.webp',
    colorway: 'Ash Grey / Blue-Green Fade',
    blurb:
      'Puff-print hoodie in ash grey, matched to track pants that fade from deep blue into green. Two pieces that only make sense together.',
    details: [
      'Grey hoodie with raised puff-print chest graphic',
      'Blue-to-green gradient dyed track pants',
      'Tapered leg with elastic cuff and side pockets',
      'Sold as a matching two-piece set',
    ],
    specs: ['380 GSM loopback cotton', 'Puff print, no-crack finish', 'Hand-dyed gradient panels'],
    sizes: [
      { size: 'S', stock: 5 },
      { size: 'M', stock: 2 },
      { size: 'L', stock: 7 },
      { size: 'XL', stock: 4 },
      { size: 'XXL', stock: 3 },
    ],
    addOn: { name: 'Gradient two-tone cap', price: 32, compareAt: 45 },
  },
  {
    id: 'peach-denim',
    name: 'Takeoff Georgia Peach Denim Jacket',
    price: 195,
    tag: 'ATL EDITION',
    tagTone: 'ink',
    categories: ['outerwear'],
    image: '/images/peach-denim.webp',
    colorway: 'Bone White / Splatter',
    blurb:
      'A white denim trucker hit with paint splatter and a hand-finished peach back panel. A love letter to Georgia, made in a run of fifty.',
    details: [
      'Rigid white denim trucker, boxy oversized cut',
      'Hand-applied paint splatter — no two are alike',
      'Embroidered Georgia peach artwork on the back',
      'Frayed hem and cuff detailing',
    ],
    specs: ['14 oz rigid cotton denim', 'Hand-splattered finish', 'Limited run of 50 pieces'],
    sizes: [
      { size: 'S', stock: 3 },
      { size: 'M', stock: 4 },
      { size: 'L', stock: 6 },
      { size: 'XL', stock: 2 },
      { size: 'XXL', stock: 1 },
    ],
    addOn: { name: 'Splatter trucker cap', price: 34, compareAt: 48 },
  },
  {
    id: 'graffiti-bundle',
    name: 'Custom Graffiti Raw-Hem Sweatshorts & Cap',
    price: 95,
    tag: '2-PIECE BUNDLE',
    tagTone: 'red',
    categories: ['tees', 'headwear'],
    image: '/images/graffiti-bundle.webp',
    colorway: 'Multi / Hand-Drawn',
    blurb:
      'Hand-drawn graffiti sweatshorts with a raw hem, bundled with a two-tone embroidered cap. Loud, comfortable, and impossible to wear quietly.',
    details: [
      'Heavyweight sweatshorts with an all-over graffiti print',
      'Raw-cut hem and elastic drawcord waist',
      'Structured two-tone cap with embroidered mark',
      'Sold as a two-piece bundle',
    ],
    specs: ['400 GSM french terry', 'Hand-drawn original artwork', 'One-size adjustable cap'],
    sizes: [
      { size: 'S', stock: 7 },
      { size: 'M', stock: 5 },
      { size: 'L', stock: 2 },
      { size: 'XL', stock: 6 },
      { size: 'XXL', stock: 4 },
    ],
    addOn: { name: 'S2E graffiti heavyweight tee', price: 42, compareAt: 60 },
  },
]

export const FREE_SHIPPING_THRESHOLD = 150

export const money = (value: number) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export const lowestStock = (product: Product) =>
  Math.min(...product.sizes.map((s) => s.stock))

export const urgencyLabel = (product: Product) => {
  const low = lowestStock(product)
  if (low <= 2) return `Only ${low} left`
  if (low <= 4) return `Low stock · ${low} left`
  return null
}
