import React from 'react';
import { Heart, Github, Youtube, Mail } from 'lucide-react';
import { personalInfo, navItems } from '../data/mockData';

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Description */}
          <div>
            <button
              onClick={() => scrollToSection('home')}
              className="text-xl font-bold text-white hover:text-cyan-400 transition-colors mb-4 block"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {'<'}<span className="text-cyan-400">SHH</span>{' />'}
            </button>
            <p 
              className="text-slate-400 text-sm leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              IT Support Professional dengan pengalaman 13+ tahun dalam troubleshooting dan web development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 
              className="text-white font-semibold mb-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Quick Links
            </h4>
            <nav className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 
              className="text-white font-semibold mb-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Connect
            </h4>
            <div className="flex gap-3 mb-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 border border-slate-700 rounded-none text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300"
              >
                <Github size={18} />
              </a>
              <a
                href={personalInfo.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 border border-slate-700 rounded-none text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300"
              >
                <Youtube size={18} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2 bg-slate-800 border border-slate-700 rounded-none text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300"
              >
                <Mail size={18} />
              </a>
            </div>
            <p 
              className="text-slate-400 text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {personalInfo.email}
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 pt-8 text-center">
          <p 
            className="text-slate-500 text-sm flex items-center justify-center gap-2"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            &copy; {new Date().getFullYear()} {personalInfo.name}. Made with 
            <Heart className="text-red-400" size={14} fill="currentColor" />
            in Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
