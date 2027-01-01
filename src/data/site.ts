// ─── ONE place to edit contact details, prices and plans ────────────────────
export const SITE = {
  name: "ElevateX Digital",
  tagline: "Websites, mobile apps, design and marketing — from idea to launch.",
  whatsapp: "923414498408", // digits only, with country code
  email: "elevatexdigital.co@gmail.com",
  location: "Gulberg Greens, Islamabad, Pakistan",
};
export const waLink = (msg = "Hello ElevateX Digital, I would like to discuss a project.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

// ─── SERVICES (A to Z) ───────────────────────────────────────────────────────
export interface Pack { label: string; price: string }
export interface Service { id: string; title: string; icon: string; desc: string; from: string; packs: Pack[]; features: string[] }

export const SERVICES: Service[] = [
  { id: "web", title: "Website Development", icon: "web",
    desc: "Fast, clean, mobile-friendly websites: landing pages, business sites and online stores.",
    from: "Rs. 10,000",
    packs: [
      { label: "Landing Page", price: "Rs. 10,000" },
      { label: "Business Website", price: "Rs. 20,000" },
      { label: "Online Store", price: "Rs. 40,000" } ],
    features: ["Mobile-friendly design", "SEO-ready structure", "Contact and lead forms", "Hosting setup help", "1 month free support"] },
  { id: "app", title: "Mobile App Development", icon: "app",
    desc: "Android and iPhone apps for your shop, service or startup. Simple to use, built to grow.",
    from: "Rs. 35,000",
    packs: [
      { label: "Android App", price: "Rs. 35,000 – 60,000" },
      { label: "Android + iPhone App", price: "Rs. 60,000 – 1,00,000" } ],
    features: ["Clean, simple screens", "Login and notifications", "Admin panel to manage data", "Publishing help", "Bug-fix support after launch"] },
  { id: "software", title: "POS and Business Software", icon: "pos",
    desc: "Billing, stock and customer records for shops, with a mobile app to watch your business from anywhere.",
    from: "Rs. 60,000",
    packs: [
      { label: "POS Basic + Mobile App", price: "Rs. 60,000" },
      { label: "POS Pro + Mobile App", price: "Rs. 1,00,000 (never above)" } ],
    features: ["Billing and invoices", "Stock and supplier records", "Customer ledger (khata)", "Daily automatic data backup", "Lifetime access and warranty"] },
  { id: "design", title: "Graphic Design", icon: "design",
    desc: "Logos, posts, flyers, banners and packaging that make your business look serious.",
    from: "Rs. 2,000",
    packs: [
      { label: "Logo Design", price: "Rs. 2,000 – 5,000" },
      { label: "Social Media Kit", price: "Rs. 3,000 – 8,000" },
      { label: "Full Branding Pack", price: "Rs. 8,000 – 20,000" } ],
    features: ["Revisions included", "Source files included", "Print-ready files", "All social media sizes", "100% original work"] },
  { id: "social", title: "Social Media Marketing", icon: "social",
    desc: "Posts, reels, stories and page management on Facebook, Instagram and TikTok.",
    from: "Rs. 6,000 / month",
    packs: [
      { label: "Basic (3 posts a week)", price: "Rs. 6,000 / month" },
      { label: "Standard (daily posts and stories)", price: "Rs. 10,000 / month" },
      { label: "Premium (with paid ads)", price: "Rs. 18,000 / month" } ],
    features: ["Custom post designs", "Monthly content calendar", "Replies and community care", "Reel and story creation", "Monthly report"] },
  { id: "video", title: "Video Editing", icon: "video",
    desc: "Reels, promo videos and YouTube edits with clean text, music and colour.",
    from: "Rs. 2,000",
    packs: [
      { label: "Short Reel (30–60 sec)", price: "Rs. 2,000 – 5,000" },
      { label: "Promo Video (1–3 min)", price: "Rs. 5,000 – 12,000" },
      { label: "YouTube Long Video", price: "Rs. 8,000 – 20,000" } ],
    features: ["Colour correction", "Text and motion graphics", "Music and sound", "Captions", "Fast delivery"] },
  { id: "brand", title: "Branding and Startup Launch", icon: "brand",
    desc: "Starting a new business? Get your name, logo, colours, website and social pages ready together.",
    from: "Rs. 7,000",
    packs: [
      { label: "Basic Branding", price: "Rs. 7,000 – 15,000" },
      { label: "Complete Identity", price: "Rs. 15,000 – 30,000" },
      { label: "Startup Launch Kit (brand + website + social)", price: "Rs. 35,000" } ],
    features: ["Logo and variations", "Colour and font system", "Business card and stationery", "Social page setup", "Brand guide"] },
  { id: "seo", title: "SEO and Google Ads", icon: "seo",
    desc: "Get found on Google. Better ranking, more calls and more walk-in customers.",
    from: "Rs. 5,000",
    packs: [
      { label: "Google Business Profile Setup", price: "Rs. 5,000 one time" },
      { label: "Starter SEO", price: "Rs. 7,000 / month" },
      { label: "Growth SEO", price: "Rs. 12,000 / month" } ],
    features: ["Keyword research", "On-page optimisation", "Technical check", "Google Analytics setup", "Monthly ranking report"] },
];

// ─── MAIN BUNDLES (shown first on the pricing page) ─────────────────────────
export interface Bundle { id: string; name: string; price: string; note: string; tag?: string; items: string[] }
export const BUNDLES: Bundle[] = [
  { id: "web", name: "Website", price: "Rs. 20,000", note: "Business website, up to 6 pages",
    items: ["Mobile-friendly design", "Contact form and WhatsApp button", "SEO-ready structure", "Hosting setup help", "1 month free support"] },
  { id: "webapp", name: "Website + Mobile App", price: "Rs. 50,000", note: "Final price", tag: "Most popular",
    items: ["Business website, up to 6 pages", "Mobile app connected to your website", "Lifetime access to the mobile app", "Website changes and revisions for life", "Hosting setup and WhatsApp support"] },
  { id: "pos", name: "POS + Mobile App", price: "Rs. 1,00,000", note: "Final price, never above this",
    items: ["POS software for your shop PC", "Mobile app to watch sales and stock", "Data saved every day with automatic backup", "One payment, lifetime access", "Lifetime warranty: any issue fixed at no extra cost"] },
];

// ─── HOSTING AND SUPPORT PLANS (for websites) ───────────────────────────────
export interface Plan { id: string; name: string; term: string; price: string; per: string; badge?: string; items: string[] }
export const PLANS: Plan[] = [
  { id: "y2", name: "2 Year Plan", term: "24 months", price: "Rs. 8,000", per: "one time",
    items: ["Hosting and SSL", "Domain renewal", "Small text and image updates", "WhatsApp support"] },
  { id: "y5", name: "5 Year Plan", term: "60 months", price: "Rs. 18,000", per: "one time", badge: "Best value",
    items: ["Everything in 2 Year", "Yearly check-up", "Priority support", "Free backup restore"] },
  { id: "life", name: "Lifetime Plan", term: "As long as your website runs", price: "Rs. 30,000", per: "one time",
    items: ["Everything in 5 Year", "Hosting and domain renewals handled", "Unlimited bug fixes", "Security updates"] },
];

export const PROCESS = [
  { n: "01", t: "Talk", d: "Tell us your idea and budget on WhatsApp. We listen first." },
  { n: "02", t: "Plan", d: "We send a simple plan with price and time. No hidden charges." },
  { n: "03", t: "Design", d: "You see the design before we build anything." },
  { n: "04", t: "Build", d: "We build it, test it on real phones and fix everything." },
  { n: "05", t: "Launch", d: "We put it live and show you how to use it." },
  { n: "06", t: "Support", d: "Your plan keeps it running and up to date." },
];
