import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { IMac, IPhone } from "@/components/Devices";

export const DESK = ["/shots/d1.webp", "/shots/d2.webp", "/shots/d3.webp"];
export const MOB = ["/shots/m1.webp", "/shots/m2.webp", "/shots/m3.webp"];

export default function Hero3D() {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const ry = useSpring(useTransform(mx, [-.5, .5], [-16, 16]), { stiffness: 70, damping: 16 });
  const rx = useSpring(useTransform(my, [-.5, .5], [9, -9]), { stiffness: 70, damping: 16 });
  const { scrollY } = useScroll();
  const sr = useSpring(useTransform(scrollY, [0, 600], [0, -70]), { stiffness: 90, damping: 22 });
  const sx = useSpring(useTransform(scrollY, [0, 600], [0, 14]), { stiffness: 90, damping: 22 });
  const rotY = useTransform([ry, sr], ([a, b]: number[]) => a + b);
  const rotX = useTransform([rx, sx], ([a, b]: number[]) => a + b);
  return (
    <div className="scene3d relative w-full max-w-[640px] mx-auto aspect-[1/.78] sm:aspect-[1/.92]"
      onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - .5); my.set((e.clientY - r.top) / r.height - .5); }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}>
      <div className="absolute inset-0 m-auto w-[70%] h-[70%] rounded-full bg-[#446882]/35 blur-3xl" />
      <motion.div className="preserve3d absolute inset-0" style={{ rotateX: rotX, rotateY: rotY }}>
        <div className="preserve3d float-a absolute left-[1%] top-[2%] w-[80%]" style={{ transform: "rotateY(-12deg) rotateX(3deg)" }}><IMac images={DESK} /></div>
        <div className="preserve3d float-b absolute right-[5%] bottom-[2%] w-[24%]" style={{ transform: "rotateY(-18deg) rotateZ(3deg)" }}><IPhone images={MOB} /></div>
      </motion.div>
    </div>
  );
}
