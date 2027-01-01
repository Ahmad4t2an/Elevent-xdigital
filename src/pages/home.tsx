import { Link } from "wouter";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Label, Tilt } from "@/components/Ui";
import { ICONS } from "@/components/icons";
import { SERVICES, PLANS, PROCESS, waLink } from "@/data/site";
import { FaArrowRight, FaWhatsapp, FaCheck } from "react-icons/fa";

function Hero3D() {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const ry = useSpring(useTransform(mx, [-.5, .5], [-18, 18]), { stiffness: 80, damping: 16 });
  const rx = useSpring(useTransform(my, [-.5, .5], [12, -12]), { stiffness: 80, damping: 16 });
  return (
    <div className="scene3d relative h-[380px] sm:h-[480px] w-full"
      onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - .5); my.set((e.clientY - r.top) / r.height - .5); }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}>
      <div className="absolute inset-0 m-auto w-72 h-72 rounded-full bg-[#446882]/40 blur-3xl" />
      <motion.div className="preserve3d absolute inset-0 flex items-center justify-center" style={{ rotateX: rx, rotateY: ry, rotateZ: -3 }}>
        {/* browser window */}
        <div className="preserve3d absolute w-[78%] max-w-[430px] rounded-2xl glass shadow-2xl p-3" style={{ transform: "translateZ(0) translateX(-6%)" }}>
          <div className="flex gap-1.5 mb-3"><i className="w-2.5 h-2.5 rounded-full bg-[#d2c1b7]/80" /><i className="w-2.5 h-2.5 rounded-full bg-[#446882]" /><i className="w-2.5 h-2.5 rounded-full bg-white/30" /></div>
          <div className="h-24 sm:h-32 rounded-xl bg-gradient-to-br from-[#234c6a] to-[#1c3c53] p-4">
            <div className="h-3 w-2/3 rounded bg-[#d2c1b7]" /><div className="h-2 w-1/2 rounded bg-white/30 mt-3" /><div className="h-6 w-20 rounded-full bg-[#d2c1b7] mt-4" />
          </div>
          <div className="grid grid-cols-3 gap-2 mt-3">{[0, 1, 2].map(i => <div key={i} className="h-14 sm:h-20 rounded-lg bg-white/10" />)}</div>
        </div>
        {/* phone */}
        <div className="preserve3d float-a absolute w-[34%] max-w-[150px] aspect-[9/18] rounded-[1.6rem] border-2 border-[#d2c1b7]/50 bg-[#0a1a26] shadow-2xl p-2" style={{ right: "12%", bottom: "6%" }}>
          <div className="w-full h-full rounded-[1.2rem] bg-gradient-to-b from-[#234c6a] to-[#0f2333] p-2.5">
            <div className="h-1.5 w-8 mx-auto rounded bg-white/30 mb-3" />
            <div className="h-10 rounded-lg bg-[#d2c1b7]/90" />
            <div className="mt-2 space-y-1.5">{[0, 1, 2, 3].map(i => <div key={i} className="h-5 rounded bg-white/10" />)}</div>
          </div>
        </div>
        {/* floating chips */}
        {[["Web", "8%", "8%", "float-b"], ["App", "74%", "2%", "float-a"], ["Design", "2%", "70%", "float-a"], ["Growth", "62%", "84%", "float-b"]].map(([t, l, tp, c]) => (
          <div key={t} className={`preserve3d ${c} absolute px-4 py-2 rounded-full bg-[#d2c1b7] text-[#0a1a26] text-xs font-bold shadow-xl`} style={{ left: l, top: tp }}>{t}</div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* HERO */}
        <section className="relative overflow-hidden -mt-16 pt-28 pb-16 sm:pt-36 sm:pb-24">
          <div className="absolute inset-0 grid-bg" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
              <Label>Digital agency · Islamabad</Label>
              <h1 className="text-4xl sm:text-6xl leading-[1.05]">
                Your business,<br /><span className="text-[#d2c1b7]">built online.</span>
              </h1>
              <p className="mt-6 text-white/65 text-base sm:text-lg max-w-lg leading-relaxed">
                Website, mobile app, design and social media. One team, simple prices, and support that lasts.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={waLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#d2c1b7] text-[#0a1a26] font-semibold hover:bg-white transition-colors"><FaWhatsapp /> Start on WhatsApp</a>
                <Link href="/pricing" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/25 text-white font-medium hover:bg-white/10 transition-colors">See pricing <FaArrowRight size={12} /></Link>
              </div>
            </motion.div>
            <Hero3D />
          </div>
        </section>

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

        {/* PLANS PREVIEW (white) */}
        <section className="bg-[#f3ede9] text-[#0a1a26] py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Label dark>Care plans</Label>
              <h2 className="text-3xl sm:text-4xl">Pay once. Stay covered.</h2>
              <p className="mt-3 text-[#446882]">Hosting, domain, updates and support for 2 years, 5 years or for life.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {PLANS.map(p => (
                <Tilt key={p.id} max={6}>
                  <div className={`relative rounded-2xl p-7 h-full ${p.badge ? "bg-[#1c3c53] text-white shadow-2xl" : "bg-white border border-[#1c3c53]/10 shadow-lg"}`}>
                    {p.badge && <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-[#d2c1b7] text-[#0a1a26] text-xs font-bold">{p.badge}</span>}
                    <h3 className="text-xl">{p.name}</h3>
                    <p className={`text-sm ${p.badge ? "text-white/60" : "text-[#446882]"}`}>{p.term}</p>
                    <p className="mt-5 text-3xl font-extrabold">{p.price}<span className="text-sm font-normal opacity-60"> {p.per}</span></p>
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
