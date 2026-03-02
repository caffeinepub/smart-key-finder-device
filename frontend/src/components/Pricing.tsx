import { CheckCircle, Zap } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const perks = [
  'Compact Bluetooth device included',
  'Free companion mobile app',
  'No subscription fees ever',
  '8–10 meter detection range',
  'Long-lasting CR2032 battery',
];

export default function Pricing() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>();

  return (
    <section id="pricing" ref={ref} className="relative py-28 px-6 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.82 0.18 210 / 0.07) 0%, transparent 70%)' }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section label */}
        <div className={`section-fade ${isVisible ? 'visible' : ''} mb-16 text-center`}>
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-neon mb-4 block">
            Pricing
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-foreground mb-6">
            Simple. <span className="text-neon">Affordable.</span>
          </h2>
        </div>

        {/* Pricing card */}
        <div className={`section-fade section-fade-delay-1 ${isVisible ? 'visible' : ''}`}>
          <div className="relative glass-dark rounded-3xl p-10 md:p-14 border border-neon/20 glow-neon text-center overflow-hidden">
            {/* Top accent line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-neon to-transparent" />

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon/10 border border-neon/30 mb-8">
              <Zap className="w-3.5 h-3.5 text-neon" />
              <span className="text-xs font-semibold tracking-widest uppercase text-neon">
                Estimated Cost
              </span>
            </div>

            {/* Price */}
            <div className="mb-4">
              <span className="font-display font-black text-8xl md:text-9xl text-neon glow-text leading-none">
                ₹780
              </span>
            </div>

            {/* Descriptor */}
            <p className="text-muted-foreground text-lg mb-2">
              Affordable alternative to expensive trackers.
            </p>
            <p className="text-neon/60 text-sm tracking-wider uppercase font-semibold mb-10">
              One-time purchase · No hidden fees
            </p>

            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent mb-10" />

            {/* Perks */}
            <div className="grid sm:grid-cols-2 gap-3 text-left max-w-lg mx-auto">
              {perks.map((perk, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-neon flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{perk}</span>
                </div>
              ))}
            </div>

            {/* Bottom accent line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-neon/40 to-transparent" />
          </div>
        </div>

        {/* Comparison note */}
        <div className={`section-fade section-fade-delay-2 ${isVisible ? 'visible' : ''} mt-8 text-center`}>
          <p className="text-muted-foreground text-sm">
            Compare to Apple AirTag (₹3,500+) or Tile Pro (₹2,800+) —{' '}
            <span className="text-neon font-semibold">Smart Key Finder delivers at a fraction of the cost.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
