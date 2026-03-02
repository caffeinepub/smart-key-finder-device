import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import FutureScope from './components/FutureScope';
import Credits from './components/Credits';

export default function App() {
  return (
    <div className="min-h-screen bg-near-black text-foreground font-body">
      <Navbar />
      <main>
        <Hero />

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent" />

        <Problem />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-neon/10 to-transparent" />

        <Solution />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-neon/10 to-transparent" />

        <HowItWorks />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-neon/10 to-transparent" />

        <Pricing />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-neon/10 to-transparent" />

        <FutureScope />
      </main>

      <Credits />
    </div>
  );
}
