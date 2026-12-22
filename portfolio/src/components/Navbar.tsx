import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    portfolio.nav.forEach((l) => { const el = document.getElementById(l.href.slice(1)); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 md:px-[4vw]">
      <nav aria-label="Primary" className="relative flex items-center justify-between rounded-full border border-white/10 bg-black/55 backdrop-blur-xl px-6 md:px-9 py-3.5 md:py-4 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
        <a href="#top" className="leading-tight">
          <span className="block font-tech font-bold tracking-[0.16em] text-xs md:text-sm uppercase">{portfolio.name}</span>
          <span className="block label !text-[0.55rem] !font-medium text-gold">{portfolio.role}</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {portfolio.nav.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a href={l.href} aria-current={isActive ? "true" : undefined}
                  className={`relative block rounded-full px-4 lg:px-5 py-2.5 font-tech font-bold text-[0.74rem] tracking-[0.12em] uppercase transition-colors duration-300 hover:text-gold ${isActive ? "text-white" : "text-white/70"}`}>
                  {l.label}
                  {isActive && <motion.span layoutId="nav-dot" className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 h-[3px] w-5 rounded-full bg-gold" />}
                </a>
              </li>
            );
          })}
        </ul>

        <button className="md:hidden p-2" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>

        <AnimatePresence>
          {open && (
            <motion.ul initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="md:hidden absolute left-0 right-0 top-full mt-2 rounded-3xl border border-white/10 bg-black/90 backdrop-blur-xl p-3 flex flex-col">
              {portfolio.nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-5 py-4 font-tech font-bold uppercase tracking-widest text-sm hover:bg-white/5 hover:text-gold">{l.label}</a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
