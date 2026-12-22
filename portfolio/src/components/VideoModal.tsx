import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { toEmbed } from "../lib/embed";
import type { Project } from "../data/portfolio";

export default function VideoModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const media = toEmbed(project.videoUrl ?? "");
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <motion.div role="dialog" aria-modal="true" aria-label={project.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} onClick={(e) => e.stopPropagation()}
        className={`relative overflow-hidden rounded-2xl border border-gold/60 bg-black shadow-2xl ${project.vertical ? "h-[85vh] aspect-[9/16] max-w-full" : "w-full max-w-5xl aspect-video"}`}>
        {media.kind === "iframe"
          ? <iframe src={media.src} title={project.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="h-full w-full" />
          : <video src={media.src} poster={project.thumbnail} controls autoPlay playsInline className="h-full w-full object-contain" />}
      </motion.div>
      <button onClick={onClose} aria-label="Close video" className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/60 hover:bg-gold hover:text-black hover:border-gold transition-colors"><X size={18} /></button>
    </motion.div>
  );
}
