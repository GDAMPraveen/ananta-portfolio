import Navbar from "../components/Navigation/Navbar";
import Hero from "../components/Hero/Hero";
import SignalStrip from "../components/sections/SignalStrip";
import Journey from "../components/sections/Journey";
import Projects from "../components/sections/Projects";
import Research from "../components/sections/Research";
import Experience from "../components/sections/Experience";
import Notes from "../components/sections/Notes";
import Contact from "../components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SignalStrip />
      <Journey />
      <Projects />
      <Research />
      <Experience />
      <Notes />
      <Contact />
    </main>
  );
}
