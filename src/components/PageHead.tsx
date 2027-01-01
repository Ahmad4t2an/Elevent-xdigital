import { motion } from "framer-motion";
import { Label } from "@/components/Ui";
import PageScene from "@/components/PageScene";

export default function PageHead({ label, title, sub, icons }: { label: string; title: string; sub?: string; icons: React.ElementType[] }) {
  return (
    <section className="relative -mt-16 pt-24 sm:pt-32 pb-10 sm:pb-14 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-4 md:gap-10 items-center text-center md:text-left">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
          <Label>{label}</Label>
          <h1 className="text-4xl sm:text-5xl leading-tight">{title}</h1>
          {sub && <p className="mt-4 text-white/65 max-w-md mx-auto md:mx-0">{sub}</p>}
        </motion.div>
        <PageScene icons={icons} />
      </div>
    </section>
  );
}
