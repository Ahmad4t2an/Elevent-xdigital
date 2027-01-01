import { motion } from "framer-motion";
import { Label } from "@/components/Ui";

export default function PageHead({ label, title, sub }: { label: string; title: string; sub?: string; icons?: unknown }) {
  return (
    <section className="relative -mt-16 pt-28 sm:pt-36 pb-12 sm:pb-16 overflow-hidden text-center">
      <div className="absolute inset-0 grid-bg" />
      <motion.div className="relative max-w-3xl mx-auto px-4" initial={{ opacity: 0, x: 80 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .6 }}>
        <Label>{label}</Label>
        <h1 className="text-4xl sm:text-5xl leading-tight">{title}</h1>
        {sub && <p className="mt-4 text-white/65">{sub}</p>}
      </motion.div>
    </section>
  );
}
