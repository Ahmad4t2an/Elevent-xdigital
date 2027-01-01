import { Link } from "wouter";
import logoSrc from "/logo.png";
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { SITE, waLink } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-[#07121b] border-t border-white/10 text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <img src={logoSrc} alt={SITE.name} style={{ height: 56, width: "auto" }} />
          <p className="mt-4 text-sm max-w-sm leading-relaxed">{SITE.tagline}</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm">Pages</h4>
          <ul className="space-y-2 text-sm">
            {[["Services", "/services"], ["Pricing", "/pricing"], ["Portfolio", "/portfolio"], ["About", "/about"], ["Contact", "/contact"]].map(([n, p]) => (
              <li key={p}><Link href={p} className="hover:text-[#d2c1b7]">{n}</Link></li>))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2 items-center"><FaWhatsapp className="text-[#d2c1b7]" /><a href={waLink()} className="hover:text-[#d2c1b7]">Chat on WhatsApp</a></li>
            <li className="flex gap-2 items-center"><FaEnvelope className="text-[#d2c1b7]" /><a href={`mailto:${SITE.email}`} className="hover:text-[#d2c1b7] break-all">{SITE.email}</a></li>
            <li className="flex gap-2 items-start"><FaMapMarkerAlt className="text-[#d2c1b7] mt-1" />{SITE.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
    </footer>
  );
}
