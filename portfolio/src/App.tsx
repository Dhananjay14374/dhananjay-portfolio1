import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Footer from "./components/Footer";
import Showreel from "./sections/Showreel";
import About from "./sections/About";
import Tools from "./sections/Tools";
import Services from "./sections/Services";
import Timeline from "./sections/Timeline";
import Work from "./sections/Work";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <div className="grain">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Showreel />
        <About />
        <Tools />
        <Services />
        <Timeline />
        <Work />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
