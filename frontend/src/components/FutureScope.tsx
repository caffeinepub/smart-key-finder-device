import { MapPin, Lightbulb, BatteryLow, Home } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const features = [
  {
    icon: MapPin,
    title: 'GPS Integration',
    desc: 'Real-time location tracking beyond Bluetooth range.',
    status: 'Coming Soon',
  },
  {
    icon: Lightbulb,
    title: 'LED Indicator',
    desc: 'Visual flash to locate keys in dark environments.',
    status: 'In Development',
  },
  {
    icon: BatteryLow,
    title: 'Battery Alert',
    desc: 'Smart notifications before your battery runs out.',
    status: 'In Development',
  },
  {
    icon: Home,
    title: 'Smart Home Compatibility',
    desc: 'Integrate with Alexa, Google Home, and more.',
    status: 'Planned',
  },
];

export default function FutureScope() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>();

  return (
    <section id="future" ref={ref} className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.82 0.18 210 / 0.05) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section label */}
        <div className={`section-fade ${isVisible ? 'visible' : ''} mb-16 text-center`}>
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-neon mb-4 block">
            Future Scope
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-foreground mb-6">
            What's <span className="text-neon">Next.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            We're just getting started. The roadmap ahead is packed with powerful upgrades.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`section-fade section-fade-delay-${i + 1} ${isVisible ? 'visible' : ''}`}
            >
              <div className="glass-dark rounded-2xl p-6 card-hover border border-neon/10 hover:border-neon/30 h-full flex flex-col group">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-neon/5 border border-neon/20 flex items-center justify-center mb-5 group-hover:bg-neon/10 group-hover:border-neon/40 transition-all duration-300 glow-neon-sm">
                  <feature.icon className="w-6 h-6 text-neon" />
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-foreground mb-2">
                  {feature.title}
                </h3>

                {/* Desc */}
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                  {feature.desc}
                </p>

                {/* Status badge */}
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-neon/5 border border-neon/15 text-neon/70 self-start">
                  {feature.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
