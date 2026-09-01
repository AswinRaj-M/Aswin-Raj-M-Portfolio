import HeroSkillsExperience from '../sections/Hero/HeroSkillsExperience';
import Experience from '../sections/Experience/Experience';
import Services from '../sections/Services/Services';
import About from '../sections/About/About';
import Contact from '../sections/Contact/Contact';

export default function Home() {
  return (
    <>
      <HeroSkillsExperience />
      <Experience />
      <Services />
      <About />
      <Contact />
    </>
  );
}
