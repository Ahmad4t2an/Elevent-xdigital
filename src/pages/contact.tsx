import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import { SERVICES, SITE, waLink } from "@/data/site";
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  const [f, setF] = useState({ name: "", phone: "", service: SERVICES[0].title, message: "" });
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(`Hello ElevateX Digital,\nName: ${f.name}\nPhone: ${f.phone}\nService: ${f.service}\n\n${f.message}`), "_blank");
  };
  const inp = "w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-white/35 focus:outline-none focus:border-[#d2c1b7]";
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHead label="Contact" title="Let's talk about your project" sub="The fastest way is WhatsApp. Or fill the form and it opens WhatsApp with your message ready." icons={[FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt]} />
        <section className="pb-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2 space-y-4">
              {[[FaWhatsapp, "WhatsApp", "Chat with us", waLink()], [FaEnvelope, "Email", SITE.email, `mailto:${SITE.email}`], [FaMapMarkerAlt, "Location", SITE.location, ""]].map(([I, l, v, h]: any) => (
                <a key={l} href={h || undefined} target={h?.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="glass rounded-2xl p-5 flex gap-4 items-center">
                  <div className="w-11 h-11 rounded-xl bg-[#d2c1b7] text-[#0a1a26] flex items-center justify-center shrink-0"><I size={18} /></div>
                  <div className="min-w-0"><p className="text-xs text-white/50">{l}</p><p className="text-sm font-medium break-words">{v}</p></div>
                </a>))}
            </div>
            <form onSubmit={send} className="md:col-span-3 glass rounded-2xl p-6 space-y-4">
              <input className={inp} placeholder="Your name" required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
              <input className={inp} placeholder="Your phone number" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} />
              <select className={inp} value={f.service} onChange={e => setF({ ...f, service: e.target.value })}>
                {SERVICES.map(s => <option key={s.id} className="text-black">{s.title}</option>)}
              </select>
              <textarea className={inp} rows={5} placeholder="Tell us about your project" required value={f.message} onChange={e => setF({ ...f, message: e.target.value })} />
              <button className="w-full inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-full bg-[#d2c1b7] text-[#0a1a26] font-semibold hover:bg-white transition-colors"><FaWhatsapp /> Send on WhatsApp</button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
