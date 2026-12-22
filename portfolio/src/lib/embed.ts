export function toEmbed(url: string) {
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if (yt) return { kind: "iframe" as const, src: `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0` };
  const vi = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vi) return { kind: "iframe" as const, src: `https://player.vimeo.com/video/${vi[1]}?autoplay=1` };
  return { kind: "video" as const, src: url };
}
