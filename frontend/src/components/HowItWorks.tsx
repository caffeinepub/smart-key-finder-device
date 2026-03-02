import { Smartphone, Wifi, Cpu, Volume2 } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const steps = [
  {
    number: '01',
    icon: Smartphone,
    title: 'Open Mobile App',
    desc: 'Launch the Smart Key Finder app on your smartphone.',
  },
  {
    number: '02',
    icon: Wifi,
    title: 'Send Bluetooth Signal',
    desc: 'Tap the locate button to broadcast a Bluetooth ping.',
  },
  {
    number: '03',
    icon: Cpu,
    title: 'Device Receives Signal',
    desc: 'The key finder picks up the signal within 8–10 meters.',
  },
  {
    number: '04',
    icon: Volume2,
    title: 'Buzzer Activates',
    desc: 'A loud buzzer sounds, guiding you straight to your keys.',
  },
];

export default function HowItWorks() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>();

  return (
    <section id="how-it-works" ref={ref} className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-grid opacity-30 pointer-events-none" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, oklch(0.82 0.18 210 / 0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section label */}
        <div className={`section-fade ${isVisible ? 'visible' : ''} mb-16 text-center`}>
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-neon mb-4 block">
            How It Works
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-foreground mb-6">
            Four Steps to <span className="text-neon">Found.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            From lost to located in seconds. No complexity, no confusion.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`section-fade section-fade-delay-${i + 1} ${isVisible ? 'visible' : ''}`}
            >
              <div className="relative glass-dark rounded-2xl p-6 card-hover border border-neon/10 hover:border-neon/30 h-full flex flex-col">
                {/* Step number */}
                <div className="font-display font-black text-5xl text-neon/10 leading-none mb-4 select-none">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-neon/10 border border-neon/20 flex items-center justify-center mb-4 glow-neon-sm">
                  <step.icon className="w-5 h-5 text-neon" />
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1">{step.desc}</p>

                {/* Connector line (not on last) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-gradient-to-r from-neon/40 to-neon/10 z-10" />
                )}

                {/* Bottom accent */}
                <div className="mt-4 h-px bg-gradient-to-r from-neon/30 to-transparent" />
              </div>
            </div>
          ))}
        </div>

        {/* Flow diagram for desktop */}
        <div className={`section-fade section-fade-delay-4 ${isVisible ? 'visible' : ''} hidden lg:flex items-center justify-center mt-12 gap-0`}>
          {steps.map((step, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-neon/10 border-2 border-neon/40 flex items-center justify-center glow-neon-sm">
                  <step.icon className="w-4 h-4 text-neon" />
                </div>
                <span className="text-xs text-neon/60 font-semibold tracking-wider uppercase">{step.number}</span>
              </div>
              {i < steps.length - 1 && (
                <div className="w-24 h-px bg-gradient-to-r from-neon/40 to-neon/20 mx-2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
