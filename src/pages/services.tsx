import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import QuoteModal from "@/components/QuoteModal";
import { Tilt } from "@/components/Ui";
import { ICONS } from "@/components/icons";
import { SERVICES } from "@/data/site";
import { FaCheck, FaCode, FaMobileAlt, FaPaintBrush, FaHashtag, FaVideo, FaSearch } from "react-icons/fa";

export default function Services() {
  const [quote, setQuote] = useState<string | null>(null);
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <AnimatePresence>{quote && <QuoteModal service={quote} onClose={() => setQuote(null)} />}</AnimatePresence>
      <main className="flex-1">
        <PageHead label="Services" title="What we do" sub="Everything your business needs online, with clear starting prices." icons={[FaCode, FaMobileAlt, FaPaintBrush, FaHashtag, FaVideo, FaSearch]} />
        <section className="bg-white text-[#0a1a26] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-6">
            {SERVICES.map(s => { const I = ICONS[s.icon]; return (
              <Tilt key={s.id} max={4}>
                <div className="h-full rounded-2xl p-7 bg-gradient-to-br from-white to-[#f3ede9] border border-[#1c3c53]/10 shadow-[0_12px_32px_-14px_rgba(28,60,83,.3)] flex flex-col">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1c3c53] text-[#d2c1b7] flex items-center justify-center"><I size={20} /></div>
                    <div><h2 className="text-xl">{s.title}</h2><p className="text-sm font-semibold text-[#234c6a]">From {s.from}</p></div>
                  </div>
                  <p className="text-sm text-[#446882] leading-relaxed mb-5">{s.desc}</p>
                  <div className="rounded-xl bg-white border border-[#1c3c53]/10 divide-y divide-[#1c3c53]/10 mb-5">
                    {s.packs.map(p => <div key={p.label} className="flex justify-between gap-3 px-4 py-3 text-sm"><span>{p.label}</span><span className="font-semibold text-[#234c6a] text-right">{p.price}</span></div>)}
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm mb-6">{s.features.map(f => <li key={f} className="flex gap-2"><FaCheck size={11} className="mt-1 text-[#446882] shrink-0" />{f}</li>)}</ul>
                  <button onClick={() => setQuote(s.title)} className="mt-auto self-start px-6 py-3 rounded-full bg-[#1c3c53] text-white text-sm font-semibold hover:bg-[#234c6a] transition-colors">Get a quote</button>
                </div>
              </Tilt>); })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
