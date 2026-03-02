import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const handleCTAClick = () => {
    const target = document.querySelector('#how-it-works');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-bg.dim_1920x1080.png"
          alt="Hero background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-near-black/60 via-near-black/30 to-near-black" />
        <div className="absolute inset-0 hero-grid opacity-60" />
      </div>

      {/* Radial glow center */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, oklch(0.82 0.18 210 / 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Product badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon/30 bg-neon/5 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-neon animate-blink" />
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-neon">
            Smart Key Finder Device
          </span>
        </div>

        {/* Main headline */}
        <h1
          className="font-display font-black uppercase leading-none tracking-tight mb-6 animate-fade-up"
          style={{
            fontSize: 'clamp(2.8rem, 8vw, 7rem)',
            animationDelay: '0.2s',
            opacity: 0,
          }}
        >
          <span className="block text-foreground">WE DON'T</span>
          <span className="block gradient-text glow-text">SEARCH.</span>
          <span className="block text-foreground">WE LOCATE.</span>
        </h1>

        {/* Tagline */}
        <p
          className="text-neon font-semibold tracking-[0.15em] uppercase text-sm md:text-base mb-4 animate-fade-up"
          style={{ animationDelay: '0.4s', opacity: 0 }}
        >
          Never Lose Your Keys Again.
        </p>

        {/* Subtext */}
        <p
          className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-up"
          style={{ animationDelay: '0.6s', opacity: 0 }}
        >
          A low-cost Bluetooth-based key tracking device designed for everyday convenience.
        </p>

        {/* CTA Button */}
        <div
          className="animate-fade-up"
          style={{ animationDelay: '0.8s', opacity: 0 }}
        >
          <button
            onClick={handleCTAClick}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold tracking-widest uppercase text-sm bg-neon text-near-black hover:bg-neon-bright transition-all duration-300 shadow-neon hover:shadow-neon-lg"
          >
            <span>Discover How It Works</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '1.2s', opacity: 0 }}>
        <span className="text-xs tracking-widest uppercase text-muted-foreground">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-neon/60 to-transparent" />
      </div>
    </section>
  );
}
