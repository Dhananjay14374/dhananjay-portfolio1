import Reveal from "./Reveal";
export default function SectionHead({ no, label, title, sub }: { no: string; label: string; title: string; sub?: string }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="label !text-[0.62rem] text-gold mb-3">{no} — {label}</p>
      <h2 className="display text-[14vw] sm:text-[10vw] md:text-[6.6vw] leading-[0.95]">{title}</h2>
      {sub && <p className="mt-4 text-mute text-lg">{sub}</p>}
    </Reveal>
  );
}
