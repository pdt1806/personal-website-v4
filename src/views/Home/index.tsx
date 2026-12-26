import HeroHeader from '../../components/HeroHeader';
import Contact from './Contact';
import { HowIBuild } from './HowIBuild';
import Projects from './Projects';
import TechStack from './TechStack';
import Work from './Work';

export default function Home() {
  return (
    <>
      <HeroHeader />
      <Work />
      <Projects />
      <TechStack />
      <HowIBuild />
      <Contact />
    </>
  );
}
