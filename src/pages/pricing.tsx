import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import { Tilt } from "@/components/Ui";
import { SERVICES, PLANS, waLink } from "@/data/site";
import { FaCheck, FaWhatsapp } from "react-icons/fa";

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHead label="Pricing" title="Fair prices, no surprises" sub="Starting prices in Pakistani rupees. The final price depends on your needs and we agree it before we start." />

        <section className="bg-[#f3ede9] text-[#0a1a26] py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl text-center mb-2">Care plans for your website or app</h2>
            <p className="text-center text-[#446882] mb-10">One payment covers hosting, domain, updates and support for the time you choose.</p>
            <div className="grid md:grid-cols-3 gap-5">
              {PLANS.map(p => (
                <Tilt key={p.id} max={6}>
                  <div className={`relative rounded-2xl p-7 h-full flex flex-col ${p.badge ? "bg-[#1c3c53] text-white shadow-2xl" : "bg-white border border-[#1c3c53]/10 shadow-lg"}`}>
                    {p.badge && <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-[#d2c1b7] text-[#0a1a26] text-xs font-bold">{p.badge}</span>}
                    <h3 className="text-xl">{p.name}</h3>
                    <p className={`text-sm ${p.badge ? "text-white/60" : "text-[#446882]"}`}>{p.term}</p>
                    <p className="mt-5 text-3xl font-extrabold">{p.price}<span className="text-sm font-normal opacity-60"> {p.per}</span></p>
                    <ul className="mt-5 space-y-2 text-sm mb-6">{p.items.map(t => <li key={t} className="flex gap-2"><FaCheck className="mt-1 text-[#446882] shrink-0" size={11} />{t}</li>)}</ul>
                    <a href={waLink(`Hello, I am interested in the ${p.name}.`)} target="_blank" rel="noreferrer"
                      className={`mt-auto inline-flex justify-center items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold ${p.badge ? "bg-[#d2c1b7] text-[#0a1a26]" : "bg-[#1c3c53] text-white"}`}><FaWhatsapp /> Choose plan</a>
                  </div>
                </Tilt>))}
            </div>
          </div>
        </section>

        <section className="bg-white text-[#0a1a26] py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl text-center mb-10">Price list</h2>
            <div className="space-y-6">
              {SERVICES.map(s => (
                <div key={s.id} className="rounded-2xl border border-[#1c3c53]/10 overflow-hidden">
                  <div className="bg-[#1c3c53] text-white px-5 py-3 font-semibold">{s.title}</div>
                  {s.packs.map(p => <div key={p.label} className="flex justify-between gap-3 px-5 py-3 text-sm border-t border-[#1c3c53]/10"><span>{p.label}</span><span className="font-semibold text-[#234c6a] text-right">{p.price}</span></div>)}
                </div>))}
            </div>
            <p className="text-center text-sm text-[#446882] mt-8">Need something different? <a href={waLink()} className="underline font-semibold">Tell us on WhatsApp</a> and we will give you an exact price.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
