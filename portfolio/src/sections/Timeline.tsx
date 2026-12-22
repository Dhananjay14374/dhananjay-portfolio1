import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import SectionHead from "../components/SectionHead";
import Reveal from "../components/Reveal";

const DURATION = 14; // seconds (illustrative loop)
type Clip = { s: number; l: number; label: string; tone: "gold" | "red" | "gray" | "blue" };
const tracks: { name: string; type: "v" | "a"; clips: Clip[] }[] = [
  { name: "V3", type: "v", clips: [{ s: 4, l: 22, label: "TITLE", tone: "gold" }, { s: 60, l: 26, label: "LOWER THIRD", tone: "gold" }] },
  { name: "V2", type: "v", clips: [{ s: 14, l: 20, label: "OVERLAY", tone: "blue" }, { s: 46, l: 14, label: "MOTION GFX", tone: "red" }, { s: 74, l: 22, label: "OVERLAY", tone: "blue" }] },
  { name: "V1", type: "v", clips: [{ s: 0, l: 24, label: "CLIP 01", tone: "gray" }, { s: 24.5, l: 20, label: "CLIP 02", tone: "gray" }, { s: 45, l: 28, label: "CLIP 03", tone: "gray" }, { s: 73.5, l: 26, label: "CLIP 04", tone: "gray" }] },
  { name: "A1", type: "a", clips: [{ s: 0, l: 48, label: "VOICE", tone: "gray" }, { s: 49, l: 51, label: "VOICE", tone: "gray" }] },
  { name: "A2", type: "a", clips: [{ s: 0, l: 100, label: "MUSIC", tone: "gold" }] },
];
const tone = { gold: "bg-gold/25 border-gold/70", red: "bg-red/25 border-red/70", gray: "bg-elev border-white/15", blue: "bg-[#3b6ea5]/25 border-[#3b6ea5]/70" };

const wave = (seed: number, n: number) => Array.from({ length: n }, (_, i) => 0.2 + 0.8 * Math.abs(Math.sin(i * 0.37 + seed) * Math.cos(i * 0.11 + seed * 2.3)));
const tc = (t: number) => {
  const total = Math.max(0, Math.floor(t * DURATION * 24)); const f = total % 24; const s = Math.floor(total / 24);
  const p = (n: number) => String(n).padStart(2, "0");
  return `00:${p(Math.floor(s / 60))}:${p(s % 60)}:${p(f)}`;
};

export default function Timeline() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-100px" });
  const [t, setT] = useState(0.32);

  useEffect(() => {
    if (reduce || !inView) return;
    let raf = 0; let last = performance.now(); let cur = 0; let shown = 0;
    const loop = (now: number) => { cur = (cur + Math.max(0, now - last) / 1000 / DURATION) % 1; last = now; if (now - shown > 50) { shown = now; setT(cur); } raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce]);

  const activeClip = tracks[2].clips.find((c) => t * 100 >= c.s && t * 100 < c.s + c.l)?.label ?? "—";
  const ticks = Array.from({ length: 29 }, (_, i) => i);

  return (
    <section id="timeline" className="px-[5vw] py-24 md:py-32 bg-bg2 border-y border-line">
      <div className="mx-auto max-w-[1700px]">
        <SectionHead no="05" label="Process" title="Every frame matters" sub="An illustration of how a story is built on the timeline." />
        <Reveal>
          <div ref={ref} className="overflow-hidden rounded-2xl border border-line bg-bg shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-2 border-b border-line bg-card px-4 py-2.5">
              {["#c83c35", "#c6a15b", "#3a3a3a"].map((c) => <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}
              <span className="ml-3 label !text-[0.55rem] text-mute">Sequence 01 — Illustration</span>
            </div>

            <div className="grid gap-px bg-line lg:grid-cols-[1.1fr_1fr]">
              <div className="relative bg-bg p-4 md:p-6">
                <p className="label !text-[0.55rem] text-mute mb-3">Program</p>
                <div className="relative aspect-video overflow-hidden rounded border border-line bg-black">
                  <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 40%, rgba(198,161,91,0.22), transparent 60%), radial-gradient(ellipse at 90% 90%, rgba(200,60,53,0.2), transparent 55%)" }} />
                  <div className="absolute inset-[7%] border border-white/10" aria-hidden="true" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <p className="display text-[7vw] lg:text-[3.2vw] leading-none">Dhananjay Kumar</p>
                    <span className="my-3 h-px w-16 bg-gold" /><p className="label !text-[0.6rem] text-gold">Video Editor</p>
                  </div>
                  <span className="absolute left-3 bottom-2 label !text-[0.5rem] text-white/60">{activeClip}</span>
                  <span className="absolute right-3 bottom-2 font-tech text-xs tracking-widest text-gold tabular-nums">{tc(t)}</span>
                </div>
              </div>
              <div className="bg-bg p-4 md:p-6">
                <p className="label !text-[0.55rem] text-mute mb-3">Workflow</p>
                <ol className="space-y-3">
                  {["Ingest & organise footage", "Rough cut & story structure", "Pacing, transitions & motion", "Sound design & mix", "Color grade & export"].map((s, i) => (
                    <li key={s} className="flex items-center gap-4 border-b border-line pb-3 last:border-0">
                      <span className="font-tech font-bold text-gold tabular-nums">0{i + 1}</span><span className="text-white/85">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="overflow-x-auto bg-bg">
              <div className="min-w-[720px] p-4 md:p-6">
                <div className="flex">
                  <div className="w-10 shrink-0" />
                  <div className="relative h-6 flex-1 border-b border-line">
                    {ticks.map((i) => (
                      <span key={i} className="absolute bottom-0 border-l border-white/25" style={{ left: `${(i / 28) * 100}%`, height: i % 4 === 0 ? 10 : 5 }}>
                        {i % 4 === 0 && <span className="absolute -top-4 left-1 font-tech text-[0.55rem] text-mute tabular-nums">{String(Math.round((i / 28) * DURATION)).padStart(2, "0")}s</span>}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="relative mt-2">
                  {tracks.map((tr, ti) => (
                    <div key={tr.name} className="flex items-stretch border-b border-line/60 py-1">
                      <div className="w-10 shrink-0 flex items-center label !text-[0.55rem] text-mute">{tr.name}</div>
                      <div className={`relative flex-1 ${tr.type === "a" ? "h-12" : "h-11"}`}>
                        {tr.clips.map((c, ci) => (
                          <div key={ci} className={`absolute inset-y-0 overflow-hidden rounded-sm border ${tone[c.tone]}`} style={{ left: `${c.s}%`, width: `${c.l}%` }}>
                            {tr.type === "a" ? (
                              <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="h-full w-full opacity-80" aria-hidden="true">
                                {wave(ti * 3 + ci, 80).map((h, k) => <rect key={k} x={k * 1.25} y={10 - h * 9} width="0.7" height={h * 18} fill={c.tone === "gold" ? "#c6a15b" : "#a5a5a5"} />)}
                              </svg>
                            ) : (<span className="absolute left-2 top-1 label !text-[0.5rem] !tracking-[0.12em] text-white/80 whitespace-nowrap">{c.label}</span>)}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  {/* playhead */}
                  <div className="pointer-events-none absolute top-[-30px] bottom-0 left-10 right-0">
                    <div className="absolute top-0 bottom-0 w-px bg-red" style={{ left: `${t * 100}%` }}>
                      <span className="absolute -top-0.5 -left-[6px] h-3 w-3 bg-red" style={{ clipPath: "polygon(0 0,100% 0,50% 100%)" }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
