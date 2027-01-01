import { Label } from "@/components/Ui";
export default function PageHead({ label, title, sub }: { label: string; title: string; sub?: string }) {
  return (
    <section className="relative -mt-16 pt-32 pb-14 overflow-hidden text-center">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-3xl mx-auto px-4">
        <Label>{label}</Label>
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        {sub && <p className="mt-4 text-white/65">{sub}</p>}
      </div>
    </section>
  );
}
