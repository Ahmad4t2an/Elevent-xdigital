import { useEffect, useState } from "react";

/** Screen that cross-fades through real screenshots of this website */
function Screen({ images, ratio }: { images: string[]; ratio: string }) {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % images.length), 3800); return () => clearInterval(t); }, [images.length]);
  return (
    <div className="relative w-full overflow-hidden bg-black" style={{ aspectRatio: ratio }}>
      {images.map((src, k) => (
        <img key={src} src={src} alt="" loading={k === 0 ? "eager" : "lazy"} decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700" style={{ opacity: k === i ? 1 : 0 }} />
      ))}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(115deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,0) 38%,rgba(255,255,255,0) 70%,rgba(255,255,255,.06) 100%)" }} />
    </div>
  );
}

/** iMac style all-in-one: silver aluminium body, black bezel, chin, neck and foot */
export function IMac({ images }: { images: string[] }) {
  return (
    <div className="preserve3d w-full" style={{ containerType: "inline-size" }}>
      <div style={{ borderRadius: "1.8cqw 1.8cqw 1.2cqw 1.2cqw", padding: "1.4cqw 1.4cqw 0", background: "linear-gradient(160deg,#f4f5f7 0%,#d7dadf 45%,#b9bdc4 100%)", boxShadow: "0 3cqw 6cqw rgba(0,0,0,.55), inset 0 0 0 .2cqw rgba(255,255,255,.7)" }}>
        <div style={{ borderRadius: ".8cqw", padding: ".9cqw", background: "#050505", boxShadow: "inset 0 0 1cqw rgba(0,0,0,.9)" }}>
          <div style={{ borderRadius: ".3cqw", overflow: "hidden" }}><Screen images={images} ratio="16/10" /></div>
        </div>
        <div style={{ height: "9.5cqw", borderRadius: "0 0 1.2cqw 1.2cqw", background: "linear-gradient(180deg,#e3e5e9,#c4c8ce)" }} />
      </div>
      <div style={{ width: "13cqw", height: "11cqw", margin: "-.2cqw auto 0", background: "linear-gradient(90deg,#9ea2a9,#e8eaee 45%,#b4b8be)", clipPath: "polygon(12% 0,88% 0,100% 100%,0 100%)" }} />
      <div style={{ width: "30cqw", height: "1.3cqw", margin: "0 auto", borderRadius: "50%/100% 100% 0 0", background: "linear-gradient(180deg,#eceef1,#a5a9b0)", boxShadow: "0 1.5cqw 2.5cqw rgba(0,0,0,.5)" }} />
    </div>
  );
}

/** iPhone style: titanium frame, dynamic island, side buttons */
export function IPhone({ images }: { images: string[] }) {
  return (
    <div className="relative w-full" style={{ containerType: "inline-size" }}>
      <i style={{ position: "absolute", left: "-1.2cqw", top: "22cqw", width: "1.4cqw", height: "8cqw", borderRadius: ".6cqw", background: "linear-gradient(90deg,#6b7078,#a9adb3)" }} />
      <i style={{ position: "absolute", left: "-1.2cqw", top: "34cqw", width: "1.4cqw", height: "13cqw", borderRadius: ".6cqw", background: "linear-gradient(90deg,#6b7078,#a9adb3)" }} />
      <i style={{ position: "absolute", right: "-1.2cqw", top: "32cqw", width: "1.4cqw", height: "18cqw", borderRadius: ".6cqw", background: "linear-gradient(270deg,#6b7078,#a9adb3)" }} />
      <div style={{ borderRadius: "15cqw", padding: "2cqw", background: "linear-gradient(145deg,#c5c8cd 0%,#6e737a 30%,#2f3237 55%,#9a9ea5 100%)", boxShadow: "0 4cqw 8cqw rgba(0,0,0,.6)" }}>
        <div style={{ borderRadius: "13cqw", padding: "1cqw", background: "#000" }}>
          <div className="relative" style={{ borderRadius: "12cqw", overflow: "hidden" }}>
            <Screen images={images} ratio="9/19.5" />
            <div style={{ position: "absolute", top: "3cqw", left: "50%", transform: "translateX(-50%)", width: "28cqw", height: "8cqw", borderRadius: "8cqw", background: "#000" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
