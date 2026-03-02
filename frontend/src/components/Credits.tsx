import { Heart } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const team = [
  { name: 'Vraj Chaudhary', role: 'Co-Founder & Hardware Lead' },
  { name: 'Daksh Patel', role: 'Co-Founder & Software Lead' },
  { name: 'Kavya Chaudhary', role: 'Co-Founder & Product Design' },
];

export default function Credits() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'smart-key-finder');

  return (
    <footer ref={ref} className="relative py-20 px-6 overflow-hidden border-t border-neon/10">
      {/* Background */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, oklch(0.82 0.18 210 / 0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Credits heading */}
        <div className={`section-fade ${isVisible ? 'visible' : ''} text-center mb-12`}>
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-neon mb-4 block">
            Credits
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl uppercase tracking-tight text-foreground mb-2">
            Built By
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-neon to-transparent mx-auto mt-4" />
        </div>

        {/* Team */}
        <div className={`section-fade section-fade-delay-1 ${isVisible ? 'visible' : ''} grid sm:grid-cols-3 gap-6 mb-16`}>
          {team.map((member, i) => (
            <div
              key={i}
              className="text-center glass-dark rounded-2xl p-6 border border-neon/10 card-hover"
            >
              {/* Avatar placeholder */}
              <div className="w-14 h-14 rounded-full bg-neon/10 border-2 border-neon/30 flex items-center justify-center mx-auto mb-4 glow-neon-sm">
                <span className="font-display font-bold text-lg text-neon">
                  {member.name.charAt(0)}
                </span>
              </div>
              <h3 className="font-semibold text-foreground text-base mb-1">{member.name}</h3>
              <p className="text-muted-foreground text-xs tracking-wide">{member.role}</p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent mb-8" />

        {/* Footer bottom */}
        <div className={`section-fade section-fade-delay-2 ${isVisible ? 'visible' : ''} flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground`}>
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-xs tracking-widest uppercase text-neon/60">
              Smart Key Finder Device
            </span>
            <span className="text-neon/30">·</span>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-neon fill-neon" />
            <span>using</span>
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon hover:text-neon-bright transition-colors duration-200 font-semibold"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
