import { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background gradient orb */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#6C63FF]/20 to-[#00D9FF]/10 blur-3xl animate-pulse-glow" />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(108, 99, 255, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(108, 99, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            {/* Greeting */}
            <div
              className={`transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <span className="text-[#00D9FF] text-lg font-medium">Hello, I'm</span>
            </div>

            {/* Name */}
            <h1
              className={`transition-all duration-700 delay-150 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <span className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white">
                Abhinav Raj
              </span>
            </h1>

            {/* Title */}
            <div
              className={`transition-all duration-700 delay-300 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <span className="text-2xl sm:text-3xl font-semibold text-gradient">
                Data Analyst & Business Strategist
              </span>
            </div>

            {/* Tagline */}
            <p
              className={`text-lg text-white/70 max-w-xl leading-relaxed transition-all duration-700 delay-450 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Transforming complex data into actionable insights. Passionate about leveraging 
              analytics to drive business growth and optimize decision-making.
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-wrap gap-4 transition-all duration-700 delay-600 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <Button
                onClick={handleScrollToProjects}
                className="bg-gradient-to-r from-[#6C63FF] to-[#00D9FF] text-white px-8 py-6 text-lg font-medium rounded-lg hover:opacity-90 hover:scale-105 transition-all duration-300 glow-purple"
              >
                View My Work
              </Button>
              <Button
                onClick={handleScrollToContact}
                variant="outline"
                className="border-white/20 text-white px-8 py-6 text-lg font-medium rounded-lg hover:bg-white/10 hover:border-white/40 transition-all duration-300"
              >
                Get In Touch
              </Button>
            </div>

            {/* Social Links */}
            <div
              className={`flex gap-4 transition-all duration-700 delay-750 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:iabhiiinav7@gmail.com"
                className="p-3 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>

            {/* Stats */}
            <div
              className={`flex flex-wrap gap-8 pt-4 transition-all duration-700 delay-900 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-[#6C63FF]">20%</div>
                <div className="text-sm text-white/60">Conversion Boost</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#00D9FF]">15%</div>
                <div className="text-sm text-white/60">Churn Reduction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#10B981]">5+</div>
                <div className="text-sm text-white/60">Data Projects</div>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div
            className={`relative hidden lg:block transition-all duration-1000 delay-300 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="relative animate-float">
              <img
                src="/images/hero-visual.jpg"
                alt="Data Visualization"
                className="w-full h-auto rounded-2xl"
              />
              {/* Glow effect behind image */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#6C63FF]/30 to-[#00D9FF]/20 rounded-2xl blur-2xl scale-110" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-700 delay-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex flex-col items-center text-white/50 hover:text-white transition-colors"
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <ArrowDown size={20} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
