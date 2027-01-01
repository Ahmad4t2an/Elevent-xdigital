import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import { Tilt, Reveal } from "@/components/Ui";
import { SERVICES, BUNDLES, PLANS, waLink } from "@/data/site";
import { ICONS } from "@/components/icons";
import { FaCheck, FaWhatsapp, FaTag, FaMobileAlt, FaCashRegister, FaCheckCircle, FaCode, FaRocket } from "react-icons/fa";

const OTHER = SERVICES.filter(s => !["web", "software"].includes(s.id));

export default function Pricing() {
  const [tab, setTab] = useState(OTHER[0].id);
  const cur = OTHER.find(s => s.id === tab)!;
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHead label="Pricing" title="Simple, fair prices" sub="Three main packages with fixed prices. Other services are listed below." icons={[FaTag, FaMobileAlt, FaCashRegister, FaCheckCircle, FaCode, FaRocket]} />

        {/* MAIN PACKAGES */}
        <section className="pb-20 -mt-2">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-6 items-stretch">
            {BUNDLES.map(b => (
              <Tilt key={b.id} max={5} className={b.tag ? "md:-my-4 order-first md:order-none" : ""}>
                <div className={`relative h-full rounded-3xl p-7 flex flex-col ${b.tag ? "bg-gradient-to-b from-[#d2c1b7] to-[#e9dfd8] text-[#0a1a26] shadow-[0_30px_80px_-20px_rgba(210,193,183,.5)]" : "glass"}`}>
                  {b.tag && <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-[#0a1a26] text-[#d2c1b7] text-xs font-bold">{b.tag}</span>}
                  <h2 className="text-xl">{b.name}</h2>
                  <p className="mt-5 text-4xl font-extrabold">{b.price}</p>
                  <p className={`text-xs mt-1 mb-6 ${b.tag ? "text-[#0a1a26]/60" : "text-white/50"}`}>{b.note}</p>
                  <ul className="space-y-3 text-sm mb-8">
                    {b.items.map(t => <li key={t} className="flex gap-2.5"><FaCheck className={`mt-1 shrink-0 ${b.tag ? "text-[#234c6a]" : "text-[#d2c1b7]"}`} size={11} />{t}</li>)}
                  </ul>
                  <a href={waLink(`Hello, I am interested in the ${b.name} package.`)} target="_blank" rel="noreferrer"
                    className={`mt-auto inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-colors ${b.tag ? "bg-[#0a1a26] text-white hover:bg-[#1c3c53]" : "bg-[#d2c1b7] text-[#0a1a26] hover:bg-white"}`}>
                    <FaWhatsapp /> Choose this
                  </a>
                </div>
              </Tilt>))}
          </div>
        </section>

        {/* OTHER SERVICES */}
        <section className="bg-white text-[#0a1a26] py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <Reveal><h2 className="text-2xl sm:text-3xl text-center mb-8">Other services</h2></Reveal>
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {OTHER.map(s => { const I = ICONS[s.icon]; return (
                <button key={s.id} onClick={() => setTab(s.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${tab === s.id ? "bg-[#1c3c53] text-white" : "bg-[#f3ede9] text-[#234c6a] hover:bg-[#e9dfd8]"}`}>
                  <I size={13} /> {s.title.replace(" Development", "").replace(" Marketing", "")}
                </button>); })}
            </div>
            <div className="rounded-2xl border border-[#1c3c53]/10 overflow-hidden shadow-lg">
              <div className="bg-[#1c3c53] text-white px-6 py-4"><h3 className="text-lg">{cur.title}</h3><p className="text-sm text-white/60 mt-1">{cur.desc}</p></div>
              {cur.packs.map(p => (
                <div key={p.label} className="flex justify-between items-center gap-4 px-6 py-4 border-t border-[#1c3c53]/10">
                  <span className="text-sm sm:text-base">{p.label}</span><span className="font-bold text-[#234c6a] text-right">{p.price}</span>
                </div>))}
            </div>
            <p className="text-center text-sm text-[#446882] mt-6">Need something different? <a href={waLink()} className="underline font-semibold">Tell us on WhatsApp</a> and we will give you an exact price.</p>
          </div>
        </section>

        {/* HOSTING PLANS */}
        <section className="bg-[#f3ede9] text-[#0a1a26] py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl text-center mb-2">Website hosting and support</h2>
            <p className="text-center text-[#446882] mb-10 text-sm">For websites bought on their own. Pay once for 2 years, 5 years or lifetime.</p>
            <div className="grid sm:grid-cols-3 gap-4">
              {PLANS.map(p => (
                <div key={p.id} className={`relative rounded-2xl p-6 ${p.badge ? "bg-[#1c3c53] text-white shadow-xl" : "bg-white border border-[#1c3c53]/10"}`}>
                  {p.badge && <span className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-[#d2c1b7] text-[#0a1a26] text-xs font-bold">{p.badge}</span>}
                  <h3 className="text-lg">{p.name}</h3>
                  <p className="mt-3 text-2xl font-extrabold">{p.price}<span className="text-xs font-normal opacity-60"> {p.per}</span></p>
                  <ul className="mt-4 space-y-1.5 text-sm">{p.items.map(t => <li key={t} className="flex gap-2"><FaCheck className="mt-1 text-[#446882] shrink-0" size={10} />{t}</li>)}</ul>
                </div>))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
