// ═══════════════════════════════════════════════════════════
//  MAWA COFFEE & ROASTER: SITE CONFIG
//  Edit this file to change text, menu, hours, images, links.
//  Anything marked  TODO  is placeholder data until real data arrives.
// ═══════════════════════════════════════════════════════════

// Helper for stock photos (swap for real photos later: just put a
// file in /public/images and use "/images/yourfile.jpg" instead)
const photo = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

// ─────────────── BRAND ───────────────
export const brand = {
  name: "Mawa Coffee & Roaster",
  shortName: "Mawa",
  nameAm: "ማዋ ኮፊ እና ሮስተር",
  tagline: "Roasted slow. Served warm.",
  taglineAm: "ቀስ ብሎ የተጠበሰ፣ በሙቀት የቀረበ",
  description:
    "A neighbourhood coffee roaster on Africa Avenue, Addis Ababa. Single-origin Ethiopian coffee, fresh bakes, and plates worth staying for.",
  rating: 4.8, // from Google Maps
  reviewCount: 34, // from Google Maps
  priceRange: "ETB 1–500", // from Google Maps
}

// ─────────────── SEO ───────────────
// Replace with the real domain once you have one.
export const siteUrl = "https://YOUR-DOMAIN.com" // TODO

export const seo = {
  titleSuffix: "Mawa Coffee & Roaster",
  image: photo("photo-1495474472287-4d71bcdd2085", 1200), // TODO real 1200x630 image
}

// ─────────────── CONTACT & LOCATION ───────────────
export const contact = {
  address: "Africa Ave, Addis Ababa 1000",
  city: "Addis Ababa, Ethiopia",
  phone: "+251 9XX XXX XXX", // TODO real number
  whatsapp: "251900000000", // TODO digits only, no +
  email: "hello@mawacoffee.com", // TODO
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Mawa+Coffee+and+Roaster+Addis+Ababa",
  mapsEmbed: "", // TODO paste the "Embed a map" src URL from Google Maps
}

export const socials = [
  { name: "Instagram", url: "https://instagram.com/", handle: "@mawacoffee" }, // TODO
  { name: "Facebook", url: "https://facebook.com/", handle: "Mawa Coffee" }, // TODO
  { name: "TikTok", url: "https://tiktok.com/", handle: "@mawacoffee" }, // TODO
]

// ─────────────── OPENING HOURS ───────────────
// Google Maps shows "Closes 8:30 PM". Opening time is a TODO.
export const hours = [
  { days: "Monday – Friday", time: "7:00 AM – 8:30 PM" }, // TODO confirm
  { days: "Saturday", time: "7:00 AM – 8:30 PM" }, // TODO confirm
  { days: "Sunday", time: "8:00 AM – 8:30 PM" }, // TODO confirm
]

// ─────────────── LIVE OPEN/CLOSED STATUS ───────────────
// 24h format. Powers the "Open now" badge automatically.
export const schedule = {
  timezone: "Africa/Addis_Ababa",
  open: "07:00", // TODO confirm
  close: "20:30", // from Google Maps
  openLabel: "7:00 AM",
  closeLabel: "8:30 PM",
}

// ─────────────── MARQUEE (scrolling strip) ───────────────
export const marqueeItems = [
  "Single-origin coffee",
  "Fresh bakes",
  "Stone-baked pizza",
  "Buna ceremony",
  "Fresh juice",
  "Burgers & more",
]

// ─────────────── SERVICES ───────────────
export const services = [
  { icon: "Armchair", title: "Dine-in", text: "Settle in with a cup and stay a while." },
  { icon: "ShoppingBag", title: "Takeaway", text: "Ready when you are, packed to travel." },
  { icon: "Bike", title: "Delivery", text: "No-contact delivery, straight to your door." },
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
export const hero = {
  eyebrow: "Coffee · Roastery · Kitchen",
  title: "Where every cup has a story.",
  subtitle:
    "Single-origin Ethiopian beans, roasted in small batches and served alongside food you'll actually crave.",
  primaryCta: { label: "Explore the menu", to: "/menu" },
  secondaryCta: { label: "Find us", to: "/contact" },
  image: photo("photo-1495474472287-4d71bcdd2085", 1200),
  floatingImage: photo("photo-1509042239860-f550ce710b93", 600),
}

// ─────────────── STORY ───────────────
export const story = {
  eyebrow: "Our story",
  title: "From the birthplace of coffee, to your table.",
  body: [
    "Ethiopia gave the world coffee. At Mawa, we honour that heritage with beans roasted fresh, poured with care, and shared the way coffee is meant to be: slowly, together.",
    "Our kitchen turns out everything from hearty plates to fresh bakes, so a quick espresso can become a long lunch.",
  ],
  image: photo("photo-1554118811-1e0d58224f24", 1000),
    stats: [
    { value: 4.8, decimals: 1, suffix: "★", label: "Google rating" },
    { value: 100, suffix: "%", label: "Ethiopian beans" }, // TODO confirm
    { value: 3, label: "Ways to enjoy" },
  ],
}

// ─────────────── MENU ───────────────
// To ADD a product: copy one block, give it a new unique id.
// To REMOVE: delete the block, or set  available: false
// category must match an id in `categories` below.
export const categories = [
  { id: "coffee", label: "Coffee", labelAm: "ቡና", icon: "Coffee" },
  { id: "drinks", label: "Fresh & Cold", labelAm: "መጠጦች", icon: "GlassWater" },
  { id: "breakfast", label: "Breakfast", labelAm: "ቁርስ", icon: "Egg" },
  { id: "mains", label: "Mains", labelAm: "ዋና ምግብ", icon: "UtensilsCrossed" },
  { id: "pizza-pasta", label: "Pizza & Pasta", labelAm: "ፒዛ እና ፓስታ", icon: "Pizza" },
  { id: "bakes", label: "Bakes & Sweet", labelAm: "ጣፋጭ", icon: "Cake" },
]

export const menu = [
  // ── COFFEE ──
  {
    id: "buna-ceremony",
    name: "Buna Ceremony Pot",
    nameAm: "ቡና",
    category: "coffee",
    price: 120,
    description: "Traditional Ethiopian jebena coffee, served with a tray of fresh snacks.",
    image: photo("photo-1447933601403-0c6688de566e"),
    tags: ["signature"],
    featured: true,
    available: true,
  },
  {
    id: "macchiato",
    name: "Ethiopian Macchiato",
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
    id: "iced-coffee",
    name: "Cold Brew",
    category: "coffee",
    price: 110,
    description: "Steeped for 16 hours. Smooth, low-acid, ice cold.",
    image: photo("photo-1517701550927-30cf4ba1dba5"),
    tags: ["cold"],
    featured: false,
    available: true,
  },

  // ── FRESH & COLD ──
  {
    id: "orange-juice",
    name: "Fresh Orange Juice",
    category: "drinks",
    price: 90,
    description: "Squeezed to order. Bright, sweet and served in our signature cup.",
    image: photo("photo-1600271886742-f049cd451bba"),
    tags: ["fresh"],
    featured: true,
    available: true,
  },
  {
    id: "spris",
    name: "Spris Juice",
    nameAm: "ስፕሪስ",
    category: "drinks",
    price: 100,
    description: "Layered seasonal fruit juices, an Addis classic.",
    image: photo("photo-1622597467836-f3285f2131b8"),
    tags: ["local favourite"],
    featured: false,
    available: true,
  },

  // ── BREAKFAST ──
  {
    id: "firfir",
    name: "Firfir",
    nameAm: "ፍርፍር",
    category: "breakfast",
    price: 180,
    description: "Shredded injera tossed in spiced berbere sauce, with a side of yoghurt.",
    image: photo("photo-1565299624946-b28f40a0ae38"),
    tags: ["local favourite"],
    featured: false,
    available: true,
  },
  {
    id: "croissant",
    name: "Butter Croissant",
    category: "breakfast",
    price: 85,
    description: "Flaky, golden and baked fresh each morning.",
    image: photo("photo-1555507036-ab1f4038808a"),
    tags: ["fresh"],
    featured: false,
    available: true,
  },

  // ── MAINS ──
  {
    id: "burger",
    name: "Mawa Burger",
    category: "mains",
    price: 320,
    description: "Juicy beef patty, melted cheese and house sauce, with crispy fries.",
    image: photo("photo-1568901346375-23c9450c58cd"),
    tags: ["bestseller"],
    featured: true,
    available: true,
  },
  {
    id: "club-sandwich",
    name: "Club Sandwich",
    category: "mains",
    price: 260,
    description: "Toasted triple-decker with chicken, egg and fresh greens.",
    image: photo("photo-1528735602780-2552fd46c7af"),
    tags: [],
    featured: false,
    available: true,
  },

  // ── PIZZA & PASTA ──
  {
    id: "pizza",
    name: "Mawa Special Pizza",
    category: "pizza-pasta",
    price: 380,
    description: "Stone-baked with mixed toppings, one pizza, four flavours.",
    image: photo("photo-1513104890138-7c749659a591"),
    tags: ["share"],
    featured: true,
    available: true,
  },
  {
    id: "pasta",
    name: "Spiced Beef Pasta",
    category: "pizza-pasta",
    price: 290,
    description: "Al dente noodles with slow-cooked spiced beef and fresh herbs.",
    image: photo("photo-1621996346565-e3dbc646d9a9"),
    tags: [],
    featured: false,
    available: true,
  },

  // ── BAKES & SWEET ──
  {
    id: "cake",
    name: "Chocolate Cake Slice",
    category: "bakes",
    price: 140,
    description: "Rich, moist and made for pairing with an espresso.",
    image: photo("photo-1578985545062-69928b1d9587"),
    tags: [],
    featured: false,
    available: true,
  },
]

// ─────────────── REVIEWS ───────────────
// TODO replace with real reviews (ask the owner's permission)
export const reviews = [
  { name: "Selam T.", text: "The macchiato is perfect and the atmosphere is so calm. My go-to work spot.", rating: 5 },
  { name: "Daniel M.", text: "Great food, not just coffee! The pizza and burger are both excellent.", rating: 5 },
  { name: "Hana A.", text: "Beautiful space, friendly staff and the fresh juice is the best in Bole.", rating: 5 },
]

// ─────────────── GALLERY ───────────────
// shape: "tall" | "square" | "wide"   tag: "space" | "coffee" | "food"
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
  { id: "food", label: "Food" },
]

export const gallery = [
  g("photo-1554118811-1e0d58224f24", "Warm light, green corners", "space", "tall"),
  g("photo-1495474472287-4d71bcdd2085", "Morning pour", "coffee", "square"),
  g("photo-1513104890138-7c749659a591", "One pizza, four flavours", "food", "wide"),
  g("photo-1447933601403-0c6688de566e", "Buna, the slow way", "coffee", "tall"),
  g("photo-1568901346375-23c9450c58cd", "The Mawa burger", "food", "square"),
  g("photo-1501339847302-ac426a4a7cbb", "A table by the window", "space", "wide"),
  g("photo-1578985545062-69928b1d9587", "Something sweet", "food", "tall"),
  g("photo-1509042239860-f550ce710b93", "Latte art, always", "coffee", "square"),
  g("photo-1621996346565-e3dbc646d9a9", "Spiced beef pasta", "food", "wide"),
]

// ─────────────── FEATURE FLAGS ───────────────
// Turn homepage sections on/off without touching any code.
export const sections = {
  hero: true,
  marquee: true,
  story: true,
  featuredMenu: true,
  services: true,
  reviews: true,
  location: true,
}

// ─────────────── HELPERS ───────────────
export const getAvailableMenu = () => menu.filter((i) => i.available)
export const getFeatured = () => menu.filter((i) => i.available && i.featured)
export const getByCategory = (id) =>
  menu.filter((i) => i.available && i.category === id)
export const formatPrice = (n) => `${n} ETB`

// One-tap WhatsApp order message for a menu item
export const orderLink = (item) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    `Hi Mawa! I'd like to order: ${item.name} (${item.price} ETB)`
  )}`

  // ─────────────── TIME-OF-DAY SUGGESTIONS (Menu page) ───────────────
// "suggest" must match a category id. Hours are 24h, Addis Ababa time.
export const dayParts = [
  { from: 5, to: 11, icon: "Sunrise", label: "Good morning", text: "Start with", suggest: "breakfast" },
  { from: 11, to: 16, icon: "Sun", label: "Lunch time", text: "Something hearty from", suggest: "mains" },
  { from: 16, to: 21, icon: "Sunset", label: "Golden hour", text: "Coffee and something sweet from", suggest: "bakes" },
]
export const dayPartFallback = {
  icon: "Moon", label: "Evening", text: "Wind down with", suggest: "coffee",
}

// ─────────────── BASKET → WHATSAPP ───────────────
export const cartLink = (lines) => {
  const total = lines.reduce((s, l) => s + l.item.price * l.qty, 0)
  const body = lines
    .map((l) => `• ${l.qty}× ${l.item.name} (${l.item.price * l.qty} ETB)`)
    .join("\n")
  const msg = `Hi Mawa! I'd like to order:\n${body}\n\nTotal: ${total} ETB`
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`
}

// ─────────────── ABOUT PAGE ───────────────
export const manifesto =
  "We believe a good cup of coffee is never in a hurry. It is roasted with patience, poured with care, and shared with people you like. That is the whole idea."

export const values = [
  { icon: "Sprout", title: "Roasted fresh", text: "Small batches, so every cup tastes like the day it was roasted." },
  { icon: "Flame", title: "Made with care", text: "From the first pour to the last crumb, nothing leaves the kitchen rushed." },
  { icon: "Users", title: "Made for sharing", text: "Big tables, long chats, and plates meant for the middle." },
]

// TODO replace with the cafe's real history (ask the owner)
export const timeline = [
  { year: "The idea", title: "A love for buna", text: "It started with one belief: Ethiopian coffee deserves a modern, welcoming home." },
  { year: "The roastery", title: "Roasting in small batches", text: "We began roasting our own beans so we could control every step, from green bean to cup." },
  { year: "The kitchen", title: "Food joins the table", text: "Pizza, burgers, pasta and fresh bakes arrived, because coffee deserves company." },
  { year: "Today", title: "A neighbourhood favourite", text: "Rated 4.8 on Google by guests who keep coming back to Africa Avenue." },
]

export const bunaSteps = [
  { icon: "Droplets", title: "Wash & sort", text: "Green beans are washed and picked over by hand, so only the best make it to the pan." },
  { icon: "Flame", title: "Roast", text: "The beans are roasted over the flame, shaken constantly until they turn dark and glossy." },
  { icon: "Wind", title: "Share the aroma", text: "The pan is carried around so every guest can breathe in the smoke. This is part of the welcome." },
  { icon: "Coffee", title: "Grind & brew", text: "The beans are ground, then brewed in a clay jebena and poured from a height into small cups." },
  { icon: "Heart", title: "Three rounds", text: "Abol, tona and baraka: three rounds, each softer than the last. Staying for all three is the point." },
]

// ─────────────── CONTACT PAGE ───────────────
// Add `day` names exactly as written. Today is highlighted automatically.
export const weeklyHours = [
  { day: "Monday", time: "7:00 AM – 8:30 PM" }, // TODO confirm
  { day: "Tuesday", time: "7:00 AM – 8:30 PM" },
  { day: "Wednesday", time: "7:00 AM – 8:30 PM" },
  { day: "Thursday", time: "7:00 AM – 8:30 PM" },
  { day: "Friday", time: "7:00 AM – 8:30 PM" },
  { day: "Saturday", time: "7:00 AM – 8:30 PM" },
  { day: "Sunday", time: "8:00 AM – 8:30 PM" },
]

export const contactTopics = ["Order", "Reservation", "Catering", "Feedback"]

export const faqs = [
  { q: "Do you take reservations?", a: "Yes. Send us a message with the topic 'Reservation', your date, time and group size, and we'll confirm on WhatsApp." }, // TODO confirm
  { q: "Do you deliver?", a: "Yes, we offer no-contact delivery. Add items to your order on the menu page and send it to us on WhatsApp." },
  { q: "Can I order ahead for takeaway?", a: "Absolutely. Build your order on the menu page, send it on WhatsApp, and we'll have it ready when you arrive." },
  { q: "Do you sell coffee beans?", a: "Ask us in store or on WhatsApp. Availability depends on the current roast." }, // TODO confirm
  { q: "Is there parking nearby?", a: "There is street parking around Africa Avenue." }, // TODO confirm
]

// Builds the WhatsApp link used by the contact form
export const contactLink = ({ name, topic, message }) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    `Hi Mawa! 👋\nTopic: ${topic}\nName: ${name}\n\n${message}`
  )}`