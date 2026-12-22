import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Mail, Play } from "lucide-react";
import { portfolio } from "../data/portfolio";

const lines = ["I EDIT.", "I CREATE.", "I TELL STORIES."];

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 70]);
  const txtY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -40]);
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden grid-bg">
      {/* lighting */}
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 45% 55% at 68% 42%, rgba(198,161,91,0.22), transparent 70%), radial-gradient(ellipse 35% 40% at 85% 80%, rgba(200,60,53,0.18), transparent 70%), linear-gradient(to bottom, rgba(8,8,8,0.2), #080808 98%)" }} />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1900px] flex-col justify-center px-[5vw] pt-32 pb-24 md:pb-28">
        <div className="relative z-20 mb-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-gold/50 px-4 py-2 label !text-[0.6rem] text-gold">{portfolio.role} · {portfolio.year}</span>
          {portfolio.available && (
            <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 label !text-[0.6rem]">
              <span className="h-2 w-2 rounded-full bg-red animate-pulse-dot" /> Available for work
            </span>
          )}
        </div>

        <motion.div style={{ y: txtY }} className="relative z-10">
          <h1 className="display text-[15.5vw] sm:text-[13vw] md:text-[9.4vw] leading-[0.88]">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.04em]">
                <motion.span className="block" initial={reduce ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.15 + i * 0.14, ease }}>{l}</motion.span>
              </span>
            ))}
            <span className="block overflow-hidden">
              <motion.span className="block outline-text" initial={reduce ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.65, ease }}>THROUGH MOTION.</motion.span>
            </span>
          </h1>
        </motion.div>

        <motion.div style={{ y: imgY }} initial={reduce ? false : { opacity: 0, y: 70 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.5, ease }}
          className="pointer-events-none absolute bottom-0 right-[-6vw] md:right-[3vw] z-[5] w-[78vw] md:w-[38vw] max-w-[760px]">
          <img src={portfolio.images.hero} alt="Dhananjay Kumar, video editor, sitting in a black shirt" width={963} height={1168} fetchPriority="high"
            className="w-full h-auto select-none"
            style={{ filter: "drop-shadow(2px 0 0 rgba(198,161,91,.7)) drop-shadow(-2px 0 0 rgba(198,161,91,.35)) drop-shadow(0 -2px 0 rgba(198,161,91,.55))", WebkitMaskImage: "linear-gradient(to bottom,#000 62%,transparent 98%)", maskImage: "linear-gradient(to bottom,#000 62%,transparent 98%)" }} draggable={false} />
        </motion.div>

        <div className="relative z-20 mt-10 md:mt-12 max-w-xl">
          <p className="font-display uppercase text-xl md:text-2xl tracking-wide">{portfolio.name}</p>
          <p className="label !text-[0.62rem] text-gold mt-2">{portfolio.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} href="#work" className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-4 label !text-[0.68rem] text-black hover:bg-white transition-colors">
              <Play size={14} fill="currentColor" /> Explore my work
            </motion.a>
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} href="#contact" className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-black/40 backdrop-blur px-7 py-4 label !text-[0.68rem] hover:border-gold hover:text-gold transition-colors">
              <Mail size={14} /> Contact me
            </motion.a>
          </div>
        </div>

        <a href="#showreel" className="absolute left-[5vw] bottom-6 z-20 label !text-[0.55rem] flex items-center gap-1.5 text-white/60 hover:text-gold transition-colors">Scroll <ArrowDown size={12} /></a>
        <span className="absolute right-[5vw] bottom-6 z-20 label !text-[0.55rem] text-white/60 hidden sm:block">Short-form ✳ Long-form</span>
      </div>
    </section>
  );
}
