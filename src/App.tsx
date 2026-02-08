import { Hero } from './components/Hero';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Participation } from './components/Participation';
import { Skills } from './components/Skills';
import { Hobbies } from './components/Hobbies';
import { Contact } from './components/Contact';
import AnoAI from './components/AnoAI';

export default function App() {
  return (
    <div className="relative min-h-screen text-slate-100 bg-black">
      {/* Animated background layer */}
      <AnoAI />
      
      {/* Content layer */}
      <div className="relative z-10">
        <Hero />
        <About />
        <Achievements />
        <Participation />
        <Skills />
        <Hobbies />
        <Contact />
      </div>
    </div>
  );
}