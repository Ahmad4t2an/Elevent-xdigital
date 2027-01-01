import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function Label({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <span className={`inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 ${dark ? "bg-[#1c3c53]/10 text-[#234c6a]" : "bg-white/10 text-[#d2c1b7]"}`}>{children}</span>;
}

/** Card that tilts in 3D toward the mouse */
export function Tilt({ children, className = "", max = 10 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-.5, .5], [max, -max]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(x, [-.5, .5], [-max, max]), { stiffness: 200, damping: 18 });
  return (
    <motion.div ref={ref} className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: .5 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={e => { const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - .5); y.set((e.clientY - r.top) / r.height - .5); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}
