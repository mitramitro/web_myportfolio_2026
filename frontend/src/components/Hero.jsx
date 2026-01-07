import React from 'react';
import { ChevronDown, Github, Youtube, Mail } from 'lucide-react';
import { personalInfo } from '../data/mockData';

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a192f 0%, #112240 50%, #0a192f 100%)' }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-400/5 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(100, 255, 218, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(100, 255, 218, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Photo Section */}
          <div className="relative">
            <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-cyan-400/30 shadow-2xl shadow-cyan-400/20">
              <img
                src={personalInfo.photo}
                alt={personalInfo.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Decorative Ring */}
            <div className="absolute inset-0 w-64 h-64 lg:w-80 lg:h-80 rounded-full border-2 border-cyan-400/20 animate-spin" style={{ animationDuration: '20s' }} />
          </div>

          {/* Text Content */}
          <div className="text-center lg:text-left">
            <p 
              className="text-cyan-400 text-sm uppercase tracking-widest mb-4"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Hello, I'm
            </p>
            
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {personalInfo.name}
            </h1>
            
            <h2 
              className="text-xl md:text-2xl text-cyan-400 mb-6"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {personalInfo.tagline}
            </h2>
            
            <p 
              className="text-slate-400 text-lg max-w-xl mb-8 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {personalInfo.subtitle}
            </p>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-8">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-slate-600 rounded-lg text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all duration-300 hover:-translate-y-1"
              >
                <Github size={20} />
              </a>
              <a
                href={personalInfo.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-slate-600 rounded-lg text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all duration-300 hover:-translate-y-1"
              >
                <Youtube size={20} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-3 border border-slate-600 rounded-lg text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all duration-300 hover:-translate-y-1"
              >
                <Mail size={20} />
              </a>
            </div>

            {/* CTA Button */}
            <button
              onClick={scrollToAbout}
              className="px-8 py-3 bg-transparent border-2 border-cyan-400 text-cyan-400 rounded-none hover:bg-cyan-400/10 transition-all duration-300 uppercase tracking-wider text-sm"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Explore More
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-cyan-400/60" size={32} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
