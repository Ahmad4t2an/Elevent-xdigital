import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/** Animated 3D scene: spinning cube, orbit rings and floating cards. Icons change per page. */
export default function PageScene({ icons }: { icons: React.ElementType[] }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const ry = useSpring(useTransform(mx, [-.5, .5], [-14, 14]), { stiffness: 70, damping: 16 });
  const rx = useSpring(useTransform(my, [-.5, .5], [8, -8]), { stiffness: 70, damping: 16 });
  const [A, B, C, D, E, F] = [0, 1, 2, 3, 4, 5].map(i => icons[i % icons.length]);
  const face = (I: React.ElementType, t: string) => (
    <div className="absolute inset-0 flex items-center justify-center rounded-2xl border border-[#d2c1b7]/40 bg-gradient-to-br from-[#234c6a] to-[#0f2333]" style={{ transform: t, backfaceVisibility: "hidden" }}>
      <I className="text-[#d2c1b7]" style={{ fontSize: "2.4rem" }} />
    </div>);
  const S = 104, h = S / 2;
  return (
    <div className="scene3d relative w-full max-w-[380px] mx-auto h-[220px] sm:h-[300px]"
      onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - .5); my.set((e.clientY - r.top) / r.height - .5); }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}>
      <div className="absolute inset-0 m-auto w-[70%] h-[70%] rounded-full bg-[#446882]/35 blur-3xl" />
      <motion.div className="preserve3d absolute inset-0 flex items-center justify-center" style={{ rotateX: rx, rotateY: ry }}>
        <div className="preserve3d ring absolute rounded-full border border-[#d2c1b7]/50" style={{ width: 250, height: 250 }} />
        <div className="preserve3d ring2 absolute rounded-full border border-white/25" style={{ width: 320, height: 320 }} />
        <div className="preserve3d cube relative" style={{ width: S, height: S }}>
          {face(A, `translateZ(${h}px)`)}{face(B, `rotateY(90deg) translateZ(${h}px)`)}{face(C, `rotateY(180deg) translateZ(${h}px)`)}
          {face(D, `rotateY(-90deg) translateZ(${h}px)`)}{face(E, `rotateX(90deg) translateZ(${h}px)`)}{face(F, `rotateX(-90deg) translateZ(${h}px)`)}
        </div>
        {[[B, "6%", "14%", "bob", 70], [C, "78%", "20%", "bob2", 110], [D, "70%", "74%", "bob", 60], [A, "10%", "72%", "bob2", 90]].map(([I, l, t, c, z]: any, i) => (
          <div key={i} className={`preserve3d ${c} absolute w-11 h-11 sm:w-12 sm:h-12 rounded-xl glass flex items-center justify-center shadow-xl`} style={{ left: l, top: t, transform: `translateZ(${z}px)` }}>
            <I className="text-[#d2c1b7]" size={18} />
          </div>))}
      </motion.div>
    </div>
  );
}
