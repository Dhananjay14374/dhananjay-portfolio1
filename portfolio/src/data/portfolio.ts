// Single editable source for all personal content.
export interface Project {
  title: string;
  description?: string;
  thumbnail?: string; // e.g. /assets/projects/my-thumb.jpg
  videoUrl?: string; // YouTube / Vimeo / .mp4 URL
  category: "short" | "long";
  software?: string[];
  vertical?: boolean; // true for 9:16 videos
}

export const portfolio = {
  name: "Dhananjay Kumar",
  role: "Video Editor",
  tagline: "Video Editor & Motion Design Enthusiast",
  year: 2026,
  email: "rohitdhananjay12345@gmail.com",
  available: true,
  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Showreel", href: "#showreel" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],
  images: {
    hero: "/assets/profile/dhananjay-hero-cutout.png",
    services: "/assets/profile/dhananjay-services-cutout.png",
    about: "/assets/profile/dhananjay-about.jpg",
  },
  // Add a real showreel later: paste a YouTube / Vimeo / .mp4 link here.
  showreel: { videoUrl: "", poster: "" },
  about: {
    heading: "Behind the Frames",
    intro:
      "Hi, I'm Dhananjay Kumar, a passionate video editor who enjoys transforming raw footage into engaging visual stories through creative cuts, smooth transitions, motion and color.",
    education: { degree: "Bachelor of Computer Applications", period: "2022–2025" },
  },
  skills: [
    { id: "premiere", name: "Adobe Premiere Pro" },
    { id: "aftereffects", name: "Adobe After Effects" },
    { id: "photoshop", name: "Adobe Photoshop" },
    { id: "davinci", name: "DaVinci Resolve" },
    { id: "capcut", name: "CapCut" },
  ],
  services: [
    { id: "reels", title: "Reels & Shorts Editing" },
    { id: "youtube", title: "YouTube Video Editing" },
    { id: "ads", title: "Commercial Ads" },
    { id: "motion", title: "Motion Graphics" },
    { id: "color", title: "Color Grading" },
    { id: "ugc", title: "UGC Ad Editing" },
  ],
  // Add real projects here later. Empty list => "Coming Soon" state.
  projects: [
    {
      title: "Edit 02",
      thumbnail: "/assets/projects/edit-02.jpg",
      videoUrl: "/assets/projects/edit-02.mp4",
      category: "short",
      vertical: true,
    },
    {
      title: "Edit 01",
      thumbnail: "/assets/projects/edit-01.jpg",
      videoUrl: "/assets/projects/edit-01.mp4",
      category: "long",
    },
  ] as Project[],
  work: [
    { id: "short", title: "Short-Form Videos" },
    { id: "long", title: "Long-Form Videos" },
  ] as { id: Project["category"]; title: string }[],
  contact: {
    heading: "Have a story to tell?",
    text: "Let's turn your footage into something worth watching.",
  },
};
