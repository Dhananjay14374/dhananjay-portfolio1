import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";
import Reveal from "../components/Reveal";

export default function About() {
  const { about } = portfolio;
  return (
    <section id="about" className="relative px-[5vw] py-24 md:py-32 bg-bg2 border-y border-line grid-bg">
      <div className="mx-auto grid max-w-[1700px] items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">
        <Reveal>
          <figure className="relative mx-auto max-w-[640px]">
            <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.4 }} className="relative aspect-[4/5] overflow-hidden border border-gold/70 p-2 group">
              <div className="relative h-full w-full overflow-hidden">
                <img src={portfolio.images.about} alt="Portrait of Dhananjay Kumar resting his chin on his hand" loading="lazy" width={2576} height={1446}
                  className="h-full w-full object-cover object-[46%_50%] saturate-[0.75] contrast-110 transition-all duration-700 group-hover:scale-105 group-hover:saturate-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
              </div>
              <span className="absolute left-5 top-5 label !text-[0.55rem] text-gold">DK / 01</span>
              <span className="absolute right-5 top-5 label !text-[0.55rem] text-white/70 flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-red animate-pulse-dot" />REC</span>
              {["left-2 top-2 border-l border-t", "right-2 top-2 border-r border-t", "left-2 bottom-2 border-l border-b", "right-2 bottom-2 border-r border-b"].map((c) => (
                <span key={c} className={`absolute h-5 w-5 border-gold ${c}`} aria-hidden="true" />
              ))}
            </motion.div>
            <figcaption className="mt-3 flex justify-between label !text-[0.55rem] text-mute">
              <span>{portfolio.name}</span><span>{portfolio.role} · {portfolio.year}</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="label !text-[0.62rem] text-gold mb-3">02 — About</p>
          <h2 className="display text-[14vw] sm:text-[10vw] lg:text-[6.6vw] leading-[0.95]">{about.heading}</h2>
          <p className="mt-8 max-w-[620px] text-lg md:text-xl leading-relaxed text-white/85">{about.intro}</p>
          <div className="mt-12 border-t border-line pt-8">
            <p className="label !text-[0.6rem] text-gold">Education</p>
            <p className="display text-3xl md:text-4xl mt-3">{about.education.degree}</p>
            <p className="font-tech text-mute mt-2 tracking-widest">{about.education.period}</p>
          </div>
          <a href="#contact" className="mt-10 inline-flex items-center gap-2 rounded-full border border-gold/60 px-8 py-4 label !text-[0.65rem] hover:bg-gold hover:text-black transition-colors">Let's work together ↗</a>
        </Reveal>
      </div>
    </section>
  );
}
