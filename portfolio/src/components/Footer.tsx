import { portfolio } from "../data/portfolio";
export default function Footer() {
  return (
    <footer className="bg-bg">
      <div className="filmstrip" aria-hidden="true" />
      <div className="px-[5vw] py-10 md:py-14">
        <div className="mx-auto grid max-w-[1700px] gap-4 text-center md:grid-cols-3 md:text-left label !text-[0.6rem]">
          <span>{portfolio.name} <span className="text-gold">— {portfolio.role}</span></span>
          <span className="md:text-center text-mute">© {portfolio.year}</span>
          <a href={`mailto:${portfolio.email}`} className="md:text-right text-mute hover:text-gold transition-colors break-all">{portfolio.email} ↗</a>
        </div>
      </div>
    </footer>
  );
}
