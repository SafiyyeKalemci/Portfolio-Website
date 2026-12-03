import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Certifications from "./components/Certifications";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { useTheme } from "./utils/theme";

function App() {
  const { theme, toggleTheme } = useTheme();
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);
  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <Hero theme={theme} />
      <About />
      <Projects />
      <Experience />
      <Education />
      <Skills />
      <Certifications />
      <Contact />
    </>
  );
}

export default App;
