import Hero from '../sections/Hero/Hero';
import About from '../sections/About/About';
import Skills3DSection from '../components/skills/Skills3DSection';
import Projects from '../sections/Projects/Projects';
import Experience from '../sections/Experience/Experience';
import Services from '../sections/Services/Services';
import Contact from '../sections/Contact/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills3DSection />
      <Projects />
      <Experience />
      <Services />
      <Contact />
    </>
  );
}
