import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import logoSrc from "/logo.png";
import { FaBars, FaTimes, FaWhatsapp } from "react-icons/fa";
import { waLink } from "@/data/site";

const links = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Pricing", path: "/pricing" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loc] = useLocation();
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => setOpen(false), [loc]);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled || open ? "bg-[#0a1a26]/90 backdrop-blur-xl border-b border-white/10" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/"><img src={logoSrc} alt="ElevateX Digital" style={{ height: 52, width: "auto" }} /></Link>
        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <Link key={l.path} href={l.path}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${loc === l.path ? "bg-[#d2c1b7] text-[#0a1a26]" : "text-white/70 hover:text-white hover:bg-white/10"}`}>
              {l.name}
            </Link>
          ))}
        </div>
        <a href={waLink()} target="_blank" rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#d2c1b7] text-[#0a1a26] text-sm font-semibold hover:bg-white transition-colors">
          <FaWhatsapp /> Get a Quote
        </a>
        <button className="md:hidden text-white p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-5 flex flex-col gap-1">
          {links.map(l => (
            <Link key={l.path} href={l.path} className={`px-4 py-3 rounded-xl text-base font-medium ${loc === l.path ? "bg-[#d2c1b7] text-[#0a1a26]" : "text-white/80 bg-white/5"}`}>{l.name}</Link>
          ))}
          <a href={waLink()} target="_blank" rel="noreferrer" className="mt-2 inline-flex justify-center items-center gap-2 px-5 py-3 rounded-xl bg-[#d2c1b7] text-[#0a1a26] font-semibold"><FaWhatsapp /> Get a Quote</a>
        </div>
      )}
    </nav>
  );
}
