import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import { Contact, Courses, Journey, Skills } from './components/Sections';
import { Progress } from './fx';
import { UIProvider } from './ui';

export default function App() {
  return (
    <UIProvider>
      <Progress />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Courses />
        <Skills />
        <Journey />
        <Contact />
      </main>
    </UIProvider>
  );
}
