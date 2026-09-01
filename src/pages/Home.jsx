import HeroSkillsExperience from '../sections/Hero/HeroSkillsExperience';
import About from '../sections/About/About';
import Projects from '../sections/Projects/Projects';
import Experience from '../sections/Experience/Experience';
import Services from '../sections/Services/Services';
import Contact from '../sections/Contact/Contact';

export default function Home() {
  return (
    <>
      <HeroSkillsExperience />
      <About />
      <Projects />
      <Experience />
      <Services />
      <Contact />
    </>
  );
}
