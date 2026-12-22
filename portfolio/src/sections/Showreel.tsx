import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { portfolio } from "../data/portfolio";
import SectionHead from "../components/SectionHead";
import Reveal from "../components/Reveal";
import { toEmbed } from "../lib/embed";

export default function Showreel() {
  const { videoUrl, poster } = portfolio.showreel;
  const [playing, setPlaying] = useState(false);
  const has = Boolean(videoUrl);
  const media = has ? toEmbed(videoUrl) : null;

  return (
    <section id="showreel" className="relative px-[5vw] py-24 md:py-32 bg-bg">
      <div className="mx-auto max-w-[1700px]">
        <SectionHead no="01" label="Showreel" title="The Art of Editing" sub="Every frame has a story." />
        <Reveal delay={0.1}>
          <div className="relative flex overflow-hidden rounded-2xl border border-gold/60 bg-bg2 shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
            <div className="filmstrip-v hidden sm:block" aria-hidden="true" />
            <motion.div whileHover={{ scale: 1.005 }} className="relative flex-1 aspect-[16/9] md:aspect-[21/9] bg-black overflow-hidden group">
              {has && playing && media ? (
                media.kind === "iframe"
                  ? <iframe src={media.src} title="Showreel" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />
                  : <video src={media.src} poster={poster || undefined} controls autoPlay className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <>
                  {poster && <img src={poster} alt="Showreel poster" className="absolute inset-0 h-full w-full object-cover opacity-60" />}
                  <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(198,161,91,0.14), transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(200,60,53,0.18), transparent 60%)" }} />
                  <div className="absolute inset-0 grid-bg opacity-60" />
                  {/* safe-area guides */}
                  <div className="absolute inset-[6%] border border-white/10" aria-hidden="true" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-4 text-center">
                    <button disabled={!has} onClick={() => setPlaying(true)} aria-label={has ? "Play showreel" : "Showreel coming soon"}
                      className={`flex h-20 w-20 md:h-24 md:w-24 items-center justify-center rounded-full border border-gold text-gold transition-all duration-300 ${has ? "hover:bg-gold hover:text-black hover:scale-110 cursor-pointer" : "cursor-default opacity-90"}`}>
                      <Play size={30} fill="currentColor" className="ml-1" />
                    </button>
                    {!has && <p className="display text-2xl md:text-4xl tracking-wide">Showreel coming soon</p>}
                  </div>
                  <span className="absolute left-5 top-4 label !text-[0.55rem] text-white/60 flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-red animate-pulse-dot" />REC</span>
                  <span className="absolute right-5 top-4 label !text-[0.55rem] text-white/60">00:00:00:00</span>
                  <span className="absolute left-5 bottom-4 label !text-[0.55rem] text-gold">{portfolio.name} · Reel {portfolio.year}</span>
                  <span className="absolute right-5 bottom-4 label !text-[0.55rem] text-white/60">16:9 · 24 FPS</span>
                </>
              )}
            </motion.div>
            <div className="filmstrip-v hidden sm:block" aria-hidden="true" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
