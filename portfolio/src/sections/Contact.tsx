import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { portfolio } from "../data/portfolio";
import Reveal from "../components/Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { email, contact } = portfolio;
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { window.prompt("Copy email:", email); }
  };
  return (
    <section id="contact" className="relative overflow-hidden bg-bg2 border-t border-line px-[5vw] py-24 md:py-36">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 50% 60% at 85% 100%, rgba(200,60,53,0.2), transparent 70%), radial-gradient(ellipse 40% 50% at 10% 0%, rgba(198,161,91,0.12), transparent 70%)" }} />
      <div className="relative mx-auto max-w-[1700px]">
        <Reveal>
          <p className="label !text-[0.62rem] text-gold mb-4">07 — Contact</p>
          <h2 className="display text-[16vw] md:text-[8.6vw] leading-[0.92]">{contact.heading}</h2>
          <p className="mt-8 max-w-xl text-lg text-mute">{contact.text}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <motion.a whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }} href={`mailto:${email}?subject=${encodeURIComponent("Video project inquiry")}`}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-5 label !text-[0.72rem] text-black shadow-[6px_6px_0_#c83c35] hover:bg-white transition-colors">
              <Mail size={18} /> Contact me
            </motion.a>
            <motion.button whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }} onClick={copy}
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-8 py-5 label !text-[0.72rem] hover:border-gold hover:text-gold transition-colors">
              {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? "Copied!" : "Copy email"}
            </motion.button>
          </div>
          <a href={`mailto:${email}`} className="mt-10 inline-block break-all font-tech text-xl md:text-3xl underline decoration-gold decoration-2 underline-offset-8 hover:text-gold transition-colors">{email}</a>
          <span role="status" className="sr-only">{copied ? "Email copied to clipboard" : ""}</span>
        </Reveal>
      </div>
    </section>
  );
}
