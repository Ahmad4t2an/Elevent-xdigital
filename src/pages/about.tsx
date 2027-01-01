import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import { Tilt, Reveal } from "@/components/Ui";
import { FaRocket, FaEye, FaTag, FaBolt, FaCheckCircle, FaHeadset } from "react-icons/fa";

const reasons = [
  { I: FaTag, t: "Fair pricing", d: "Clear prices you can plan around." },
  { I: FaBolt, t: "Fast delivery", d: "We respect your deadlines." },
  { I: FaCheckCircle, t: "Careful work", d: "Every page, post and line of code is checked." },
  { I: FaHeadset, t: "Real support", d: "Message us and a real person replies." },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHead label="About" title="The mind behind ElevateX" sub="Small team, direct contact, work that is done properly." icons={[FaRocket, FaEye, FaBolt, FaCheckCircle, FaHeadset, FaTag]} />
        <section className="bg-white text-[#0a1a26] py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl mb-4">Meet <span className="text-[#446882]">Ahmad Ali</span></h2>
              <p className="text-[#446882] leading-relaxed mb-4">Based in DHA Bahawalpur, Ahmad Ali is a digital marketing specialist and web developer. He founded ElevateX Digital to help businesses do well online, from a first logo to a full website, mobile app and business software.</p>
              <p className="text-[#446882] leading-relaxed">You talk directly with the person who builds your project. No middlemen, no confusion.</p>
            </div>
            <div className="space-y-4">
              {[[FaRocket, "Our mission", "Give every business, small or big, a clean and professional digital presence at a fair price."], [FaEye, "Our vision", "To be a trusted digital partner for businesses across Pakistan."]].map(([I, t, d]: any) => (
                <Tilt key={t} max={5}><div className="rounded-2xl p-6 bg-gradient-to-br from-white to-[#f3ede9] border border-[#1c3c53]/10 shadow-lg">
                  <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-lg bg-[#1c3c53] text-[#d2c1b7] flex items-center justify-center"><I /></div><h3 className="text-lg">{t}</h3></div>
                  <p className="text-sm text-[#446882]">{d}</p></div></Tilt>))}
            </div>
          </div>
        </section>
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Reveal><h2 className="text-2xl sm:text-3xl text-center mb-10">Why choose us</h2></Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {reasons.map(({ I, t, d }) => (
                <Tilt key={t}><div className="glass rounded-2xl p-6 text-center h-full">
                  <div className="w-12 h-12 rounded-full bg-[#d2c1b7]/15 text-[#d2c1b7] flex items-center justify-center mx-auto mb-4"><I size={20} /></div>
                  <h3 className="font-semibold mb-1">{t}</h3><p className="text-sm text-white/55">{d}</p></div></Tilt>))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
