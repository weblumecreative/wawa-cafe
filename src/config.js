// ═══════════════════════════════════════════════════════════
//  WAWA COFFEE: SITE CONFIG
//  Edit this file to change text, menu, hours, images, links.
//  Anything marked  TODO  is placeholder data until real data arrives.
// ═══════════════════════════════════════════════════════════

// Helper for stock photos (swap for real photos later: put a file in
// /public/images and use "/images/yourfile.jpg" instead)
const photo = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

// ─────────────── BRAND ───────────────
export const brand = {
  name: "Wawa Coffee",
  shortName: "Wawa",
  nameAm: "ዋዋ ቡና", // TODO confirm spelling with the owner
  tagline: "Freshly made, always delicious.",
  taglineAm: "በየቀኑ የደስታ ጊዜ",
  description:
    "Your daily dose of happiness. Freshly made coffee and cakes on the 2nd floor of Fayma Mall, Bethel, Addis Ababa.",
  followers: 7338, // Instagram, Dec 2026
  followersLabel: "7.3K",
}

// ─────────────── SEO ───────────────
// Replace with the real domain once you have one.
export const siteUrl = "https://YOUR-DOMAIN.com" // TODO

export const seo = {
  titleSuffix: "Wawa Coffee",
  image: photo("photo-1495474472287-4d71bcdd2085", 1200), // TODO real 1200x630 image
}

// ─────────────── CONTACT & LOCATION ───────────────
export const contact = {
  address: "Fayma Mall, 2nd Floor, Bethel",
  city: "Addis Ababa, Ethiopia",
  phone: "+251 99 903 1314",
  whatsapp: "251999031314", // TODO confirm this number has WhatsApp (digits only, no +)
  email: "hello@wawacoffee.com", // TODO
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Fayma+Mall+Bethel+Addis+Ababa",
  mapsEmbed: "", // TODO paste the "Embed a map" src URL from Google Maps
}

export const socials = [
  { name: "Instagram", url: "https://instagram.com/wawacoffee.et", handle: "@wawacoffee.et" },
  { name: "Facebook", url: "https://facebook.com/", handle: "Wawa Coffee" }, // TODO real page link
]

// ─────────────── OPENING HOURS ───────────────
// TODO CONFIRM. Instagram says "2:30 am - 3:30 pm", which looks like
// Ethiopian time (= 8:30 AM - 9:30 PM). Keep hours / weeklyHours / schedule in sync.
export const hours = [{ days: "Every day", time: "8:30 AM – 9:30 PM" }]

export const schedule = {
  timezone: "Africa/Addis_Ababa",
  open: "08:30", // TODO confirm
  close: "21:30", // TODO confirm
  openLabel: "8:30 AM",
  closeLabel: "9:30 PM",
}

export const weeklyHours = [
  { day: "Monday", time: "8:30 AM – 9:30 PM" },
  { day: "Tuesday", time: "8:30 AM – 9:30 PM" },
  { day: "Wednesday", time: "8:30 AM – 9:30 PM" },
  { day: "Thursday", time: "8:30 AM – 9:30 PM" },
  { day: "Friday", time: "8:30 AM – 9:30 PM" },
  { day: "Saturday", time: "8:30 AM – 9:30 PM" },
  { day: "Sunday", time: "8:30 AM – 9:30 PM" },
]

// ─────────────── MARQUEE (scrolling strip) ───────────────
export const marqueeItems = [
  "Freshly made",
  "Buna jebena",
  "Cakes & sweets",
  "Iced & cold",
  "Always delicious",
  "Your daily dose of happiness",
]

// ─────────────── SERVICES ───────────────
export const services = [
  { icon: "Armchair", title: "Dine-in", text: "Settle in with a cup and a slice, and stay a while." },
  { icon: "ShoppingBag", title: "Takeaway", text: "Grab your coffee and cake, packed to travel." },
  { icon: "MessageCircle", title: "Order ahead", text: "Build your order on the site and send it on WhatsApp." }, // TODO add delivery if offered
]

// ─────────────── NAVIGATION ───────────────
export const nav = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Our Story", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Visit", to: "/contact" },
]

// ─────────────── HERO ───────────────
// The LAST word of the title is shown in orange italic.
export const hero = {
  eyebrow: "Coffee · Cakes · Bethel",
  title: "Your daily dose of happiness.",
  subtitle:
    "Freshly made, always delicious. Coffee poured with care and cakes worth saving room for, on the 2nd floor of Fayma Mall.",
  primaryCta: { label: "Explore the menu", to: "/menu" },
  secondaryCta: { label: "Find us", to: "/contact" },
  image: photo("photo-1495474472287-4d71bcdd2085", 1200),
  floatingImage: photo("photo-1578985545062-69928b1d9587", 600),
}

// ─────────────── STORY ───────────────
// TODO replace with the real story (ask the owner)
export const story = {
  eyebrow: "Our story",
  title: "From a cup of buna to the last bite of cake.",
  body: [
    "Ethiopia gave the world coffee. At Wawa, we honour that heritage with coffee that is freshly made, poured with care, and shared the way it is meant to be: slowly, together.",
    "Beside every cup there is something sweet. Cakes, cookies and little bites, made to turn a quick coffee into a small celebration.",
  ],
  image: photo("photo-1554118811-1e0d58224f24", 1000),
  stats: [
    { value: 7.3, decimals: 1, suffix: "K", label: "Instagram followers" },
    { value: 100, suffix: "%", label: "Freshly made" },
    { value: 3, label: "Ways to enjoy" },
  ],
}

// ─────────────── MENU ───────────────
// To ADD a product: copy one block, give it a new unique id.
// To REMOVE: delete the block, or set  available: false
// category must match an id in `categories` below.
// TODO all prices are placeholders until the owner sends the real menu.
export const categories = [
  { id: "coffee", label: "Hot Coffee", labelAm: "ትኩስ ቡና", icon: "Coffee" },
  { id: "cold", label: "Cold Drinks", labelAm: "ቀዝቃዛ መጠጦች", icon: "CupSoda" },
  { id: "cakes", label: "Cakes & Sweets", labelAm: "ኬክ", icon: "Cake" },
  { id: "cookies", label: "Cookies & Bites", labelAm: "ጣፋጭ", icon: "Cookie" },
]

export const menu = [
  // ── HOT COFFEE ──
  {
    id: "buna-jebena",
    name: "Buna Jebena",
    nameAm: "ቡና",
    category: "coffee",
    price: 120,
    description: "Traditional Ethiopian coffee from the clay jebena, poured slowly and served with incense.",
    image: photo("photo-1447933601403-0c6688de566e"),
    tags: ["signature"],
    featured: true,
    available: true,
  },
  {
    id: "macchiato",
    name: "Macchiato",
    nameAm: "ማኪያቶ",
    category: "coffee",
    price: 70,
    description: "Bold espresso marked with silky steamed milk. The city's favourite.",
    image: photo("photo-1485808191679-5f86510681a2"),
    tags: ["bestseller"],
    featured: true,
    available: true,
  },
  {
    id: "espresso",
    name: "Espresso",
    category: "coffee",
    price: 50,
    description: "Short, strong and rich, with a golden crema.",
    image: photo("photo-1510707577719-ae7c14805e3a"),
    tags: [],
    featured: false,
    available: true,
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "coffee",
    price: 85,
    description: "Equal parts espresso, steamed milk and thick velvety foam.",
    image: photo("photo-1572442388796-11668a67e53d"),
    tags: [],
    featured: false,
    available: true,
  },
  {
    id: "latte",
    name: "Signature Latte",
    category: "coffee",
    price: 95,
    description: "Smooth, creamy and finished with hand-poured latte art.",
    image: photo("photo-1459755486867-b55449bb39ff"),
    tags: [],
    featured: false,
    available: true,
  },
  {
    id: "mocha",
    name: "Mocha",
    category: "coffee",
    price: 105,
    description: "Espresso and steamed milk melted together with rich chocolate.",
    image: photo("photo-1578314675249-a6910f80cc4e"),
    tags: [],
    featured: false,
    available: true,
  },

  // ── COLD DRINKS ──
  {
    id: "iced-latte",
    name: "Iced Latte",
    category: "cold",
    price: 110,
    description: "Chilled espresso and milk over ice. Light, creamy and refreshing.",
    image: photo("photo-1461023058943-07fcbe16d735"),
    tags: ["cold"],
    featured: true,
    available: true,
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    category: "cold",
    price: 110,
    description: "Steeped slowly for a smooth, low-acid, ice cold cup.",
    image: photo("photo-1517701550927-30cf4ba1dba5"),
    tags: ["cold"],
    featured: false,
    available: true,
  },
  {
    id: "iced-mocha",
    name: "Iced Mocha",
    category: "cold",
    price: 125,
    description: "Chocolate, espresso and milk over ice, finished with cream.",
    image: photo("photo-1572286258217-40142c1c6a70"),
    tags: [],
    featured: false,
    available: true,
  },

  // ── CAKES & SWEETS ──
  {
    id: "choc-cake",
    name: "Chocolate Cake",
    nameAm: "ኬክ",
    category: "cakes",
    price: 150,
    description: "Rich, moist chocolate layers. Made for pairing with an espresso.",
    image: photo("photo-1578985545062-69928b1d9587"),
    tags: ["bestseller"],
    featured: true,
    available: true,
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    category: "cakes",
    price: 170,
    description: "Soft crimson sponge with silky cream cheese frosting.",
    image: photo("photo-1586985289688-ca3cf47d3e6e"),
    tags: [],
    featured: false,
    available: true,
  },
  {
    id: "cheesecake",
    name: "Cheesecake",
    category: "cakes",
    price: 180,
    description: "Creamy and smooth on a buttery biscuit base.",
    image: photo("photo-1565958011703-44f9829ba187"),
    tags: [],
    featured: true,
    available: true,
  },
  {
    id: "tiramisu",
    name: "Tiramisu",
    category: "cakes",
    price: 190,
    description: "Coffee-soaked layers with mascarpone and a dusting of cocoa.",
    image: photo("photo-1571115177098-24ec42ed204d"),
    tags: [],
    featured: false,
    available: true,
  },

  // ── COOKIES & BITES ──
  {
    id: "choc-chip-cookie",
    name: "Chocolate Chip Cookie",
    category: "cookies",
    price: 60,
    description: "Golden edges, a soft centre and plenty of chocolate.",
    image: photo("photo-1499636136210-6f4ee915583e"),
    tags: ["fresh"],
    featured: false,
    available: true,
  },
  {
    id: "brownie",
    name: "Fudgy Brownie",
    category: "cookies",
    price: 90,
    description: "Dense, dark and fudgy. The perfect partner for a macchiato.",
    image: photo("photo-1606313564200-e75d5e30476c"),
    tags: [],
    featured: false,
    available: true,
  },
]

// ─────────────── REVIEWS ───────────────
// Hidden by default (sections.reviews = false). TODO add real reviews
// with the owner's permission, then turn the section on.
export const reviews = [
  { name: "Customer name", text: "Add a real review here.", rating: 5 },
  { name: "Customer name", text: "Add a real review here.", rating: 5 },
  { name: "Customer name", text: "Add a real review here.", rating: 5 },
]

// ─────────────── GALLERY ───────────────
// shape: "tall" | "square" | "wide"   tag: "space" | "coffee" | "cakes"
// To use your own photos: src: "/images/my-photo.jpg", full: "/images/my-photo.jpg"
const g = (id, caption, tag, shape) => ({
  src: photo(id, 700),
  full: photo(id, 1600),
  caption,
  tag,
  shape,
})

export const galleryTags = [
  { id: "all", label: "All" },
  { id: "space", label: "The space" },
  { id: "coffee", label: "Coffee" },
  { id: "cakes", label: "Cakes" },
]

export const gallery = [
  g("photo-1554118811-1e0d58224f24", "Warm light, quiet corners", "space", "tall"),
  g("photo-1495474472287-4d71bcdd2085", "The morning pour", "coffee", "square"),
  g("photo-1578985545062-69928b1d9587", "Chocolate, layer by layer", "cakes", "wide"),
  g("photo-1447933601403-0c6688de566e", "Buna, the slow way", "coffee", "tall"),
  g("photo-1565958011703-44f9829ba187", "Something sweet", "cakes", "square"),
  g("photo-1501339847302-ac426a4a7cbb", "A table for two", "space", "wide"),
  g("photo-1509042239860-f550ce710b93", "Latte art, always", "coffee", "tall"),
  g("photo-1571115177098-24ec42ed204d", "Cake o'clock", "cakes", "square"),
  g("photo-1485808191679-5f86510681a2", "The perfect macchiato", "coffee", "wide"),
]

// ─────────────── ABOUT PAGE ───────────────
export const manifesto =
  "We believe a good day starts with a good cup. Freshly made, always delicious, and shared with people you like. That is our daily dose of happiness."

export const values = [
  { icon: "Sprout", title: "Freshly made", text: "Coffee and cakes prepared fresh, so everything tastes the way it should." },
  { icon: "Flame", title: "Made with care", text: "From the first pour to the last crumb, nothing leaves the counter rushed." },
  { icon: "Users", title: "Sweet moments", text: "A cup, a slice and good company. That is all it takes." },
]

// TODO replace with the cafe's real history (ask the owner)
export const timeline = [
  { year: "The idea", title: "A love for buna", text: "It started with one belief: Ethiopian coffee deserves a modern, welcoming home." },
  { year: "The first cup", title: "Opening the doors", text: "We opened on the 2nd floor of Fayma Mall with a small menu and a big welcome." },
  { year: "The sweet side", title: "Cakes join the counter", text: "Cakes, cookies and bites arrived, because coffee deserves company." },
  { year: "Today", title: "A growing family", text: "Over 7,000 people follow our daily moments on Instagram, and every one of them is welcome." },
]

export const bunaSteps = [
  { icon: "Droplets", title: "Wash & sort", text: "Green beans are washed and picked over by hand, so only the best make it to the pan." },
  { icon: "Flame", title: "Roast", text: "The beans are roasted over the flame, shaken constantly until they turn dark and glossy." },
  { icon: "Wind", title: "Share the aroma", text: "The pan is carried around so every guest can breathe in the smoke. This is part of the welcome." },
  { icon: "Coffee", title: "Grind & brew", text: "The beans are ground, then brewed in a clay jebena and poured from a height into small cups." },
  { icon: "Heart", title: "Three rounds", text: "Abol, tona and baraka: three rounds, each softer than the last. Staying for all three is the point." },
]

// ─────────────── CONTACT PAGE ───────────────
export const contactTopics = ["Order", "Reservation", "Cakes", "Feedback"]

export const faqs = [
  { q: "Where are you located?", a: "We're on the 2nd floor of Fayma Mall in Bethel, Addis Ababa. Tap 'Get directions' for the map." },
  { q: "Can I order ahead for takeaway?", a: "Absolutely. Build your order on the menu page, send it on WhatsApp, and we'll have it ready when you arrive." },
  { q: "Do you take reservations?", a: "Send us a message with the topic 'Reservation', your date, time and group size, and we'll confirm on WhatsApp." }, // TODO confirm
  { q: "Can I order a whole cake?", a: "Ask us on WhatsApp with the topic 'Cakes' and tell us the date and size you need." }, // TODO confirm
  { q: "Do you deliver?", a: "Message us on WhatsApp and we'll let you know what's possible for your area." }, // TODO confirm
]

// ─────────────── TIME-OF-DAY SUGGESTIONS (Menu page) ───────────────
// "suggest" must match a category id. Hours are 24h, Addis Ababa time.
export const dayParts = [
  { from: 5, to: 11, icon: "Sunrise", label: "Good morning", text: "Start with", suggest: "coffee" },
  { from: 11, to: 16, icon: "Sun", label: "Afternoon", text: "Cool down with", suggest: "cold" },
  { from: 16, to: 21, icon: "Sunset", label: "Golden hour", text: "Something sweet from", suggest: "cakes" },
]
export const dayPartFallback = {
  icon: "Moon", label: "Evening", text: "Wind down with", suggest: "coffee",
}

// ─────────────── FEATURE FLAGS ───────────────
// Turn homepage sections on/off without touching any code.
export const sections = {
  hero: true,
  marquee: true,
  story: true,
  featuredMenu: true,
  services: true,
  reviews: false, // turn on after adding real reviews
  location: true,
}

// ─────────────── HELPERS ───────────────
export const getAvailableMenu = () => menu.filter((i) => i.available)
export const getFeatured = () => menu.filter((i) => i.available && i.featured)
export const getByCategory = (id) =>
  menu.filter((i) => i.available && i.category === id)
export const formatPrice = (n) => `${n} ETB`

// One-tap WhatsApp order message for a single item
export const orderLink = (item) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    `Hi ${brand.shortName}! I'd like to order: ${item.name} (${item.price} ETB)`
  )}`

// Basket → WhatsApp
export const cartLink = (lines) => {
  const total = lines.reduce((s, l) => s + l.item.price * l.qty, 0)
  const body = lines
    .map((l) => `• ${l.qty}× ${l.item.name} (${l.item.price * l.qty} ETB)`)
    .join("\n")
  const msg = `Hi ${brand.shortName}! I'd like to order:\n${body}\n\nTotal: ${total} ETB`
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`
}

// Contact form → WhatsApp
export const contactLink = ({ name, topic, message }) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    `Hi ${brand.shortName}! 👋\nTopic: ${topic}\nName: ${name}\n\n${message}`
  )}`