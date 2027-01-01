import { useRef, useState, useLayoutEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";

let counter = 0;
/** Scroll-linked reveal: slides in from left / right / bottom while scrolling down,
 *  and slides back out the same way when scrolling up. */
export function Reveal({ children, className = "", from }: { children: React.ReactNode; className?: string; from?: "left" | "right" | "up" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [dir, setDir] = useState<"left" | "right" | "up">(from || "up");
  useLayoutEffect(() => {
    if (from || !ref.current) return;
    const r = ref.current.getBoundingClientRect(); const c = (r.left + r.width / 2) / window.innerWidth;
    if (c < 0.38) setDir("left"); else if (c > 0.62) setDir("right");
    else setDir(window.innerWidth < 768 ? (counter++ % 2 ? "right" : "left") : "up");
  }, [from]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.98", "start 0.6"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  const d = mobile ? 70 : 140;
  const x = useTransform(p, [0, 1], [dir === "left" ? -d : dir === "right" ? d : 0, 0]);
  const y = useTransform(p, [0, 1], [dir === "up" ? 90 : 30, 0]);
  const opacity = useTransform(p, [0, 0.7], [0, 1]);
  return <motion.div ref={ref} className={className} style={{ x, y, opacity }}>{children}</motion.div>;
}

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
    <Reveal className={className}>
    <motion.div ref={ref} className="h-full" style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={e => { const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - .5); y.set((e.clientY - r.top) / r.height - .5); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
    </Reveal>
  );
}
