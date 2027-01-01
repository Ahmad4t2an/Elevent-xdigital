import { Link } from "wouter";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Hero3D, { DESK, MOB } from "@/components/Hero3D";
import { IMac, IPhone } from "@/components/Devices";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Label, Tilt } from "@/components/Ui";
import { ICONS } from "@/components/icons";
import { SERVICES, BUNDLES, PROCESS, waLink } from "@/data/site";
import { FaArrowRight, FaWhatsapp, FaCheck } from "react-icons/fa";

function ScrollDevices() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ry = useTransform(scrollYProgress, [0, .5, 1], [38, 0, -38]);
  const rx = useTransform(scrollYProgress, [0, .5, 1], [14, 4, 14]);
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 items-center">
        <div className="text-center lg:text-left">
          <Label>Website + Mobile App</Label>
          <h2 className="text-3xl sm:text-4xl leading-tight">One website.<br /><span className="text-[#d2c1b7]">One app in your customer's pocket.</span></h2>
          <p className="mt-5 text-white/65 max-w-md mx-auto lg:mx-0 leading-relaxed">We build your website and connect a mobile app to it. Changes you make show up in both. Lifetime app access and website revisions are included.</p>
          <p className="mt-6 text-3xl font-extrabold">Rs. 50,000 <span className="text-sm font-normal text-white/50">final price</span></p>
          <Link href="/pricing" className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#d2c1b7] text-[#0a1a26] font-semibold hover:bg-white transition-colors">See all prices <FaArrowRight size={12} /></Link>
        </div>
        <div ref={ref} className="scene3d relative max-w-[560px] w-full mx-auto aspect-[1/.9]">
          <motion.div className="preserve3d absolute inset-0" style={{ rotateY: ry, rotateX: rx, y }}>
            <div className="preserve3d absolute left-0 top-[6%] w-[80%]" style={{ transform: "translateZ(0)" }}><IMac images={DESK} /></div>
            <div className="preserve3d absolute right-[5%] bottom-[2%] w-[24%]" style={{ transform: "translateZ(90px)" }}><IPhone images={MOB} /></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* HERO */}
        <section className="relative overflow-hidden -mt-16 pt-24 pb-10 sm:pt-36 sm:pb-24">
          <div className="absolute inset-0 grid-bg" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <motion.div className="text-center lg:text-left" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
              <Label>Digital agency · Bahawalpur</Label>
              <h1 className="text-[2.6rem] sm:text-6xl leading-[1.05]">
                Your business,<br /><span className="text-[#d2c1b7]">built online.</span>
              </h1>
              <p className="mt-6 text-white/65 text-base sm:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Website, mobile app, design and social media. One team, simple prices, and support that lasts.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
                <a href={waLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#d2c1b7] text-[#0a1a26] font-semibold hover:bg-white transition-colors"><FaWhatsapp /> Start on WhatsApp</a>
                <Link href="/pricing" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/25 text-white font-medium hover:bg-white/10 transition-colors">See pricing <FaArrowRight size={12} /></Link>
              </div>
            </motion.div>
            <Hero3D />
          </div>
        </section>

        <ScrollDevices />

        {/* SERVICES (white) */}
        <section className="bg-white text-[#0a1a26] py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Label dark>Everything in one place</Label>
              <h2 className="text-3xl sm:text-4xl">From idea to launch, A to Z</h2>
              <p className="mt-3 text-[#446882]">Starting a business or growing one? We handle the whole digital side.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SERVICES.map((s, i) => { const I = ICONS[s.icon]; return (
                <motion.div key={s.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .05 }}>
                  <Tilt className="h-full">
                    <Link href="/services" className="block h-full rounded-2xl p-6 bg-gradient-to-br from-white to-[#f3ede9] border border-[#1c3c53]/10 shadow-[0_10px_30px_-12px_rgba(28,60,83,.25)] hover:shadow-[0_20px_40px_-12px_rgba(28,60,83,.35)] transition-shadow">
                      <div className="w-12 h-12 rounded-xl bg-[#1c3c53] text-[#d2c1b7] flex items-center justify-center mb-5"><I size={20} /></div>
                      <h3 className="text-lg mb-2">{s.title}</h3>
                      <p className="text-sm text-[#446882] leading-relaxed">{s.desc}</p>
                      <p className="mt-4 text-sm font-semibold text-[#234c6a]">From {s.from}</p>
                    </Link>
                  </Tilt>
                </motion.div>); })}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12"><Label>How it works</Label><h2 className="text-3xl sm:text-4xl">Simple and clear, six steps</h2></div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PROCESS.map((p, i) => (
                <motion.div key={p.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }}
                  className="glass rounded-2xl p-6">
                  <span className="text-4xl font-extrabold text-[#d2c1b7]/40">{p.n}</span>
                  <h3 className="text-xl mt-2 mb-1">{p.t}</h3><p className="text-sm text-white/60">{p.d}</p>
                </motion.div>))}
            </div>
          </div>
        </section>

        {/* BUNDLES (white) */}
        <section className="bg-[#f3ede9] text-[#0a1a26] py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Label dark>Simple pricing</Label>
              <h2 className="text-3xl sm:text-4xl">Three packages. Fixed prices.</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5 items-stretch">
              {BUNDLES.map(p => (
                <Tilt key={p.id} max={5}>
                  <div className={`relative rounded-2xl p-7 h-full ${p.tag ? "bg-[#1c3c53] text-white shadow-2xl md:-my-3" : "bg-white border border-[#1c3c53]/10 shadow-lg"}`}>
                    {p.tag && <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-[#d2c1b7] text-[#0a1a26] text-xs font-bold">{p.tag}</span>}
                    <h3 className="text-xl">{p.name}</h3>
                    <p className="mt-4 text-3xl font-extrabold">{p.price}</p>
                    <p className={`text-xs mt-1 ${p.tag ? "text-white/55" : "text-[#446882]"}`}>{p.note}</p>
                    <ul className="mt-5 space-y-2 text-sm">{p.items.map(t => <li key={t} className="flex gap-2"><FaCheck className="mt-1 text-[#446882] shrink-0" size={11} />{t}</li>)}</ul>
                  </div>
                </Tilt>))}
            </div>
            <div className="text-center mt-10"><Link href="/pricing" className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#1c3c53] text-white font-semibold hover:bg-[#234c6a]">All prices <FaArrowRight size={12} /></Link></div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-5xl">Ready to start?</h2>
            <p className="mt-4 text-white/65">Send us a message. We reply with a clear plan and price.</p>
            <a href={waLink()} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#d2c1b7] text-[#0a1a26] font-semibold hover:bg-white transition-colors"><FaWhatsapp /> Chat with us</a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
