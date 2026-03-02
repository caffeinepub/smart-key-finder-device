import { Bluetooth, Weight, Radio } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const features = [
  {
    icon: Weight,
    title: 'Compact & Lightweight',
    desc: 'Fits on any keychain without adding bulk. Barely noticeable, always there.',
  },
  {
    icon: Bluetooth,
    title: 'Bluetooth-Enabled',
    desc: 'Seamless wireless connectivity with your smartphone. No setup hassle.',
  },
  {
    icon: Radio,
    title: 'Works within 8–10 Meters',
    desc: 'Reliable range for indoor use — covers your entire home or office.',
  },
];

export default function Solution() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>();

  return (
    <section id="solution" ref={ref} className="relative py-28 px-6 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.82 0.18 210 / 0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className={`section-fade ${isVisible ? 'visible' : ''} mb-16 text-center`}>
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-neon mb-4 block">
            The Solution
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-foreground mb-6">
            Meet the <span className="text-neon">Smart Key Finder</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Engineered for simplicity. Built for reliability. Designed to end the search forever.
          </p>
        </div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Device image */}
          <div className={`section-fade section-fade-delay-1 ${isVisible ? 'visible' : ''} flex justify-center`}>
            <div className="relative">
              {/* Glow ring */}
              <div
                className="absolute inset-0 rounded-full animate-pulse-glow"
                style={{
                  background: 'radial-gradient(circle, oklch(0.82 0.18 210 / 0.15) 0%, transparent 70%)',
                  transform: 'scale(1.2)',
                }}
              />
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl bg-surface border border-neon/20 flex items-center justify-center overflow-hidden animate-float">
                <img
                  src="/assets/generated/device-render.dim_600x600.png"
                  alt="Smart Key Finder Device"
                  className="w-full h-full object-contain p-8"
                />
              </div>
              {/* Corner accents */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-neon/60 rounded-tl-lg" />
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-neon/60 rounded-tr-lg" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-neon/60 rounded-bl-lg" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-neon/60 rounded-br-lg" />
            </div>
          </div>

          {/* Feature cards */}
          <div className={`section-fade section-fade-delay-2 ${isVisible ? 'visible' : ''} space-y-4`}>
            {features.map((feature, i) => (
              <div
                key={i}
                className="glass-dark rounded-2xl p-6 card-hover border border-neon/10 hover:border-neon/30"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-neon/10 border border-neon/20 flex items-center justify-center flex-shrink-0 glow-neon-sm">
                    <feature.icon className="w-5 h-5 text-neon" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base uppercase tracking-wide text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Spec badge */}
            <div className="mt-6 flex flex-wrap gap-3">
              {['BLE 5.0', 'CR2032 Battery', '< 5g Weight', 'IP44 Rated'].map((spec) => (
                <span
                  key={spec}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-neon/5 border border-neon/20 text-neon"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
