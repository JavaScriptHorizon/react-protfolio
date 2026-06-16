import gsap from "gsap";

import Footer from "./components/blocks/Footer";
import Navbar from "./components/blocks/Navbar";
import { About, Contact, Hero, Skills } from "./components/sections";

import { ScrollSmoother, SplitText, ScrollTrigger } from "gsap/all";

import "./App.css";
import { useScrollSmoother } from "./animations";
import CursorMouse from "./components/CursorMouse";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

function App() {
  useScrollSmoother();
  return (
    <main id="smooth-wrapper">
      <Navbar />
      <div id="smooth-content">
        <Hero />
        <Skills />
        <About />
        <Contact />
        <Footer />
      </div>
      <CursorMouse />
    </main>
  );
}

export default App;
