import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { portfolio } from "../data/portfolio";
import Reveal from "../components/Reveal";
import ServiceArt from "../components/ServiceArt";

const tilts = [-0.5, 0.4, -0.3, 0.4, -0.4, 0.5];
const outline = "drop-shadow(3px 0 0 #c83c35) drop-shadow(-3px 0 0 #c83c35) drop-shadow(0 3px 0 #c83c35) drop-shadow(0 -3px 0 #c83c35)";

function Card({ id, title, i }: { id: string; title: string; i: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.1 }} whileHover={{ y: -10, rotate: tilts[i] * 2 }} style={{ rotate: tilts[i] }} className="relative group">
      <div className="relative">
        <div className="absolute inset-0 translate-x-2 translate-y-2.5 bg-red torn-bottom" aria-hidden="true" />
        <div className="relative torn-bottom bg-card border border-line pb-10">
          <div className="aspect-[16/9] overflow-hidden border-b border-line"><div className="h-full w-full transition-transform duration-700 group-hover:scale-110"><ServiceArt id={id} /></div></div>
          <div className="px-6 pt-5">
            <span className="font-tech font-bold text-gold tracking-widest text-sm">0{i + 1}</span>
            <h3 className="display text-[clamp(1.7rem,2.5vw,2.5rem)] mt-1 leading-[1] max-w-[14ch]">{title}</h3>
          </div>
        </div>
        <span className="tape absolute -top-4 left-[40%] h-12 w-14 rotate-[6deg]" aria-hidden="true" />
      </div>
    </motion.li>
  );
}

export default function Services() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 40, reduce ? 0 : -40]);

  return (
    <section id="services" className="bg-bg">
      <div ref={ref} className="relative overflow-hidden bg-night border-b border-line" style={{ backgroundColor: "#050505" }}>
        <p className="label !text-[0.62rem] text-gold absolute left-[5vw] top-8 z-20">04 — What I do</p>
        <div className="relative flex h-[62vw] min-h-[340px] max-h-[720px] items-center justify-center pt-8">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
            <div className="flex w-max animate-marquee font-serif font-black uppercase text-[22vw] md:text-[11vw] leading-none">
              {[0, 1].map((k) => (
                <div key={k} className="flex shrink-0 items-center gap-[4vw] pr-[4vw]" aria-hidden={k === 1}>
                  {[0, 1, 2].map((n) => (<span key={n} className="flex items-center gap-[4vw]">WHAT I CREATE <span className="text-gold text-[0.45em]">♣</span></span>))}
                </div>
              ))}
            </div>
          </div>
          <motion.img style={{ y, filter: outline }} src={portfolio.images.services} alt="Dhananjay Kumar cut-out portrait with red outline" loading="lazy" width={963} height={1134}
            className="relative z-10 h-[88%] w-auto object-contain object-bottom self-end" />
        </div>
      </div>

      <div className="relative grid-bg px-[5vw] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1700px] gap-10 md:grid-cols-[110px_1fr] md:gap-14">
          <Reveal className="hidden md:flex items-center justify-center">
            <span className="font-display uppercase text-gold text-[8rem] leading-none [writing-mode:vertical-rl] rotate-180" style={{ textShadow: "6px 5px 0 #c83c35" }}>Services</span>
          </Reveal>
          <h2 className="display md:hidden text-6xl text-gold" style={{ textShadow: "4px 3px 0 #c83c35" }}>Services</h2>
          <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-16 pt-6">
            {portfolio.services.map((s, i) => <Card key={s.id} id={s.id} title={s.title} i={i} />)}
          </ul>
        </div>
      </div>
    </section>
  );
}
