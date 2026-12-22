const words = ["CUT", "COLOR", "MOTION", "SOUND", "STORY"];
export default function Marquee() {
  const row = Array.from({ length: 3 }).flatMap((_, k) =>
    words.flatMap((w, i) => [
      <span key={`${k}-${w}`} className={i % 2 ? "outline-text" : ""}>{w}</span>,
      <span key={`${k}-${w}-s`} className="text-gold text-[0.55em]" aria-hidden="true">{i % 2 ? "◆" : "♣"}</span>,
    ])
  );
  return (
    <div className="border-y border-line bg-bg2 overflow-hidden" role="presentation">
      <div className="filmstrip" aria-hidden="true" />
      <div className="py-5 md:py-7 overflow-hidden">
        <div className="flex w-max animate-marquee display text-[13vw] md:text-[6vw] leading-none">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center gap-[4vw] pr-[4vw]" aria-hidden={k === 1}>{row}</div>
          ))}
        </div>
      </div>
      <div className="filmstrip" aria-hidden="true" />
    </div>
  );
}
