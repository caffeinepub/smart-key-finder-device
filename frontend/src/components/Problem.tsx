import { Clock, Brain, AlertTriangle } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const stats = [
  { icon: Clock, value: '15 min', label: 'Average time lost searching for keys daily' },
  { icon: Brain, value: '3×', label: 'More stress reported on days keys go missing' },
  { icon: AlertTriangle, value: '₹2,000+', label: 'Annual cost of replacing lost keys' },
];

export default function Problem() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>();

  return (
    <section id="problem" ref={ref} className="relative py-28 px-6 overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.82 0.18 210 / 0.05) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className={`section-fade ${isVisible ? 'visible' : ''} mb-16 text-center`}>
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-neon mb-4 block">
            The Problem
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-foreground mb-6">
            Sound <span className="text-neon">Familiar?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Every morning, millions of people start their day with the same frustrating ritual.
          </p>
        </div>

        {/* Main content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Icon + copy */}
          <div className={`section-fade section-fade-delay-1 ${isVisible ? 'visible' : ''}`}>
            <div className="flex items-start gap-6 mb-8">
              <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-neon/5 border border-neon/20 flex items-center justify-center">
                <img
                  src="/assets/generated/problem-icon.dim_128x128.png"
                  alt="Problem icon"
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-foreground mb-2 uppercase tracking-wide">
                  The Daily Struggle
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  You're already late. You check your pockets — nothing. The couch cushions, the kitchen counter, under the mail pile...
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { highlight: 'Wasted time', rest: ' — minutes turn into hours across a year.' },
                { highlight: 'Mounting stress', rest: ' — the panic of being late compounds everything.' },
                { highlight: 'Disrupted routines', rest: ' — one missing key derails your entire day.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-neon mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <span className="text-neon font-semibold">{item.highlight}</span>
                    {item.rest}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Stats */}
          <div className={`section-fade section-fade-delay-2 ${isVisible ? 'visible' : ''} grid gap-4`}>
            {stats.map((stat, i) => (
              <div
                key={i}
                className="glass-dark rounded-2xl p-6 card-hover flex items-center gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-neon/10 border border-neon/20 flex items-center justify-center flex-shrink-0">
                  <stat.icon className="w-5 h-5 text-neon" />
                </div>
                <div>
                  <div className="font-display font-bold text-2xl text-neon">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-0.5">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
