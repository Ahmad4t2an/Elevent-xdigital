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
export interface Pack { label: string; price: string; note?: string }
export interface Service { id: string; title: string; icon: string; desc: string; from: string; packs: Pack[]; features: string[] }

export const SERVICES: Service[] = [
  { id: "web", title: "Website Development", icon: "web",
    desc: "Fast, clean, mobile-friendly websites — landing pages, business sites and online stores.",
    from: "Rs. 15,000",
    packs: [
      { label: "Landing Page", price: "Rs. 15,000 – 25,000" },
      { label: "Business Website", price: "Rs. 25,000 – 50,000" },
      { label: "Online Store", price: "Rs. 50,000 – 1,00,000" } ],
    features: ["Mobile-friendly design", "SEO-ready structure", "Contact and lead forms", "Hosting setup help", "1 month free support"] },
  { id: "app", title: "Mobile App Development", icon: "app",
    desc: "Android and iPhone apps for your shop, service or startup — simple to use, built to grow.",
    from: "Rs. 60,000",
    packs: [
      { label: "Android App", price: "Rs. 60,000 – 1,20,000" },
      { label: "Android + iPhone App", price: "Rs. 1,20,000 – 2,50,000" },
      { label: "Custom App with Admin Panel", price: "Rs. 2,50,000+" } ],
    features: ["Clean, simple screens", "Login and notifications", "Admin panel to manage data", "Play Store publishing help", "Bug-fix support after launch"] },
  { id: "software", title: "Business Software and POS", icon: "pos",
    desc: "Billing, stock and customer records for shops and small businesses, made around how you work.",
    from: "Rs. 40,000",
    packs: [
      { label: "Basic Billing and Stock", price: "Rs. 40,000 – 80,000" },
      { label: "POS with Reports", price: "Rs. 80,000 – 1,50,000" },
      { label: "Custom Business System", price: "Rs. 1,50,000+" } ],
    features: ["Billing and invoices", "Stock and supplier records", "Customer ledger (khata)", "Backup and restore", "Training for your staff"] },
  { id: "design", title: "Graphic Design", icon: "design",
    desc: "Logos, posts, flyers, banners and packaging that make your business look serious.",
    from: "Rs. 3,000",
    packs: [
      { label: "Logo Design", price: "Rs. 3,000 – 8,000" },
      { label: "Social Media Kit", price: "Rs. 5,000 – 12,000" },
      { label: "Full Branding Pack", price: "Rs. 15,000 – 30,000" } ],
    features: ["Revisions included", "Source files included", "Print-ready files", "All social media sizes", "100% original work"] },
  { id: "social", title: "Social Media Marketing", icon: "social",
    desc: "Posts, reels, stories and page management on Facebook, Instagram and TikTok.",
    from: "Rs. 8,000 / month",
    packs: [
      { label: "Basic (3 posts a week)", price: "Rs. 8,000 / month" },
      { label: "Standard (daily posts and stories)", price: "Rs. 15,000 / month" },
      { label: "Premium (full plan with paid ads)", price: "Rs. 25,000 / month" } ],
    features: ["Custom post designs", "Monthly content calendar", "Replies and community care", "Reel and story creation", "Monthly report"] },
  { id: "video", title: "Video Editing", icon: "video",
    desc: "Reels, promo videos and YouTube edits with clean text, music and colour.",
    from: "Rs. 3,000",
    packs: [
      { label: "Short Reel (30–60 sec)", price: "Rs. 3,000 – 8,000" },
      { label: "Promo Video (1–3 min)", price: "Rs. 8,000 – 20,000" },
      { label: "YouTube Long Video", price: "Rs. 15,000 – 35,000" } ],
    features: ["Colour correction", "Text and motion graphics", "Music and sound", "Captions", "Fast delivery"] },
  { id: "brand", title: "Branding and Startup Launch", icon: "brand",
    desc: "Starting a new business? Get your name, logo, colours, website and social pages ready together.",
    from: "Rs. 10,000",
    packs: [
      { label: "Basic Branding", price: "Rs. 10,000 – 20,000" },
      { label: "Complete Identity", price: "Rs. 25,000 – 50,000" },
      { label: "Startup Launch Kit (brand + website + social)", price: "Rs. 60,000+" } ],
    features: ["Logo and variations", "Colour and font system", "Business card and stationery", "Social page setup", "Brand guide"] },
  { id: "seo", title: "SEO and Google Ads", icon: "seo",
    desc: "Get found on Google. Better ranking, more calls and more walk-in customers.",
    from: "Rs. 10,000 / month",
    packs: [
      { label: "Starter SEO", price: "Rs. 10,000 / month" },
      { label: "Growth SEO", price: "Rs. 20,000 / month" },
      { label: "Google Business Profile Setup", price: "Rs. 5,000 one time" } ],
    features: ["Keyword research", "On-page optimisation", "Technical check", "Google Analytics setup", "Monthly ranking report"] },
];

// ─── CARE PLANS (hosting, domain, updates, support) ──────────────────────────
export interface Plan { id: string; name: string; term: string; price: string; per: string; badge?: string; items: string[] }
export const PLANS: Plan[] = [
  { id: "y2", name: "2 Year Plan", term: "24 months", price: "Rs. 20,000", per: "one time",
    items: ["Hosting and SSL included", "Domain renewal included", "Small text and image updates", "Bug fixes", "WhatsApp support"] },
  { id: "y5", name: "5 Year Plan", term: "60 months", price: "Rs. 45,000", per: "one time", badge: "Best value",
    items: ["Everything in the 2 Year Plan", "Yearly performance check", "Priority support", "Free backup restore", "Save more than 50% against yearly renewal"] },
  { id: "life", name: "Lifetime Plan", term: "As long as your project runs", price: "Rs. 90,000", per: "one time",
    items: ["Everything in the 5 Year Plan", "Hosting and domain renewals handled", "Unlimited bug fixes", "Security updates", "Direct line to the developer"] },
];

export const PROCESS = [
  { n: "01", t: "Talk", d: "Tell us your idea and budget on WhatsApp. We listen first." },
  { n: "02", t: "Plan", d: "We send a simple plan with price and time. No hidden charges." },
  { n: "03", t: "Design", d: "You see the design before we build anything." },
  { n: "04", t: "Build", d: "We build it, test it on real phones and fix everything." },
  { n: "05", t: "Launch", d: "We put it live and show you how to use it." },
  { n: "06", t: "Support", d: "Your care plan keeps it running and up to date." },
];
