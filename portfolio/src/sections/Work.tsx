import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Plus } from "lucide-react";
import { portfolio, type Project } from "../data/portfolio";
import VideoModal from "../components/VideoModal";
import SectionHead from "../components/SectionHead";

function Empty({ title }: { title: string }) {
  return (
    <div className="px-4 md:px-[6.5rem] pb-12 pt-2">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <li key={i} className="relative aspect-video rounded-xl border border-dashed border-gold/40 bg-card/60 flex items-center justify-center">
            {["left-2 top-2 border-l border-t", "right-2 top-2 border-r border-t", "left-2 bottom-2 border-l border-b", "right-2 bottom-2 border-r border-b"].map((c) => <span key={c} className={`absolute h-3 w-3 border-gold ${c}`} aria-hidden="true" />)}
            <span className="label !text-[0.55rem] text-mute">Slot 0{i + 1}</span>
          </li>
        ))}
      </ul>
      <p className="display text-3xl md:text-5xl mt-8">Coming soon</p>
      <p className="mt-2 max-w-md text-sm text-mute">New {title.toLowerCase()} are being edited and will be added here.</p>
    </div>
  );
}

export default function Work() {
  const [open, setOpen] = useState<string | null>(null);
  const [playing, setPlaying] = useState<Project | null>(null);
  return (
    <section id="work" className="grid-bg bg-bg px-[5vw] py-24 md:py-32">
      <div className="mx-auto max-w-[1700px]">
        <SectionHead no="06" label="Selected projects" title="Selected work" sub="Two formats for video work." />
        <div className="border-t border-line">
          {portfolio.work.map((w, i) => {
            const isOpen = open === w.id;
            const items = portfolio.projects.filter((p) => p.category === w.id);
            return (
              <div key={w.id} className={`border-b border-line transition-all duration-500 ${isOpen ? "rounded-3xl bg-bg2 border-gold/40 border my-1 shadow-[0_20px_60px_rgba(0,0,0,0.5)]" : ""}`}>
                <h3>
                  <button onClick={() => setOpen(isOpen ? null : w.id)} aria-expanded={isOpen} aria-controls={`panel-${w.id}`} className="group flex w-full items-center gap-4 md:gap-10 px-3 md:px-4 py-8 md:py-10 text-left">
                    <span className="label !text-[0.6rem] text-gold w-6 md:w-10 self-start pt-3 md:pt-5">0{i + 1}</span>
                    <span className="display flex-1 text-[9vw] md:text-[4.6vw] group-hover:translate-x-2 group-hover:text-gold transition-all duration-300">{w.title}</span>
                    <span className="label !text-[0.6rem] text-mute hidden sm:block">{items.length} {items.length === 1 ? "Video" : "Videos"}</span>
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 group-hover:bg-gold group-hover:border-gold group-hover:text-black transition-colors"><Plus size={18} /></motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`panel-${w.id}`} role="region" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                      {items.length === 0 ? <Empty title={w.title} /> : (
                        <ul className="grid gap-6 px-4 md:px-[6.5rem] pb-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                          {items.map((p) => (
                            <li key={p.title} className={p.vertical ? "max-w-[320px]" : ""}>
                              <button onClick={() => setPlaying(p)} aria-label={`Play ${p.title}`} className="group/card block w-full text-left">
                                <div className={`relative overflow-hidden rounded-xl border border-line bg-card ${p.vertical ? "aspect-[9/16]" : "aspect-video"}`}>
                                  {p.thumbnail && <img src={p.thumbnail} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-105" />}
                                  <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover/card:bg-black/10">
                                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-black/50 text-gold backdrop-blur transition-all group-hover/card:bg-gold group-hover/card:text-black group-hover/card:scale-110"><Play size={22} fill="currentColor" className="ml-1" /></span>
                                  </span>
                                </div>
                                <p className="display text-2xl mt-3">{p.title}</p>
                                {p.description && <p className="text-sm text-mute">{p.description}</p>}
                                {p.software && <p className="label !text-[0.55rem] text-gold mt-2">{p.software.join(" · ")}</p>}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
      <AnimatePresence>{playing && <VideoModal project={playing} onClose={() => setPlaying(null)} />}</AnimatePresence>
    </section>
  );
}
