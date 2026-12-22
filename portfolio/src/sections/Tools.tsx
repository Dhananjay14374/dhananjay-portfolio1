import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";
import SectionHead from "../components/SectionHead";

const T = ({ t, c }: { t: string; c: string }) => (
  <span className="font-[Inter] font-bold tracking-tight text-[clamp(2.4rem,4.2vw,4rem)] leading-none" style={{ color: c }}>{t}</span>
);
const DaVinci = () => (
  <svg viewBox="0 0 100 100" className="w-[58%]" role="img" aria-label="DaVinci Resolve">
    <defs><linearGradient id="dvg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff3d6e" /><stop offset=".35" stopColor="#ffd400" /><stop offset=".65" stopColor="#38e07b" /><stop offset="1" stopColor="#2f7bff" /></linearGradient></defs>
    <rect x="3" y="3" width="94" height="94" rx="24" fill="url(#dvg)" /><rect x="11" y="11" width="78" height="78" rx="18" fill="#17497d" />
    <circle cx="50" cy="34" r="14" fill="#3aa0f0" /><circle cx="35" cy="62" r="15" fill="#d9f20f" /><circle cx="65" cy="62" r="15" fill="#f4163f" />
  </svg>
);
const CapCut = () => (
  <svg viewBox="0 0 100 100" className="w-[50%]" role="img" aria-label="CapCut" fill="#fff">
    <path d="M10 22h14l30 22v12L24 78H10l24-22z" /><path d="M52 20h16l24 30-24 30H52l20-30z" />
  </svg>
);
const icon = (id: string) => id === "premiere" ? <T t="Pr" c="#9999ff" /> : id === "aftereffects" ? <T t="Ae" c="#d291ff" /> : id === "photoshop" ? <T t="Ps" c="#31a8ff" /> : id === "davinci" ? <DaVinci /> : <CapCut />;

export default function Tools() {
  return (
    <section id="tools" className="px-[5vw] py-24 md:py-32 bg-bg">
      <div className="mx-auto max-w-[1700px]">
        <SectionHead no="03" label="Toolkit" title="Tools behind my edits" />
        <ul className="grid grid-cols-2 gap-4 md:gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {portfolio.skills.map((s, i) => (
            <motion.li key={s.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="group relative flex aspect-[4/5] flex-col rounded-2xl border border-line bg-card p-5 transition-colors hover:border-gold/60 hover:bg-elev">
              <span className="label !text-[0.6rem] text-gold">0{i + 1}</span>
              <div className="flex flex-1 items-center justify-center">{icon(s.id)}</div>
              <span className="h-px w-8 bg-gold transition-all duration-500 group-hover:w-full" />
              <span className="mt-3 label !text-[0.62rem] !tracking-[0.14em]">{s.name}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
