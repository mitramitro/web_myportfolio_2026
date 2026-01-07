import React from 'react';
import { GraduationCap, Briefcase, Users } from 'lucide-react';
import { aboutMe, education, personalInfo } from '../data/mockData';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p 
            className="text-cyan-400 text-sm uppercase tracking-widest mb-4"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Get To Know
          </p>
          <h2 
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            About Me
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Description */}
          <div>
            <p 
              className="text-slate-300 text-lg leading-relaxed mb-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {aboutMe.description}
            </p>
            <p 
              className="text-slate-400 text-base leading-relaxed mb-8"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {aboutMe.additionalInfo}
            </p>

            {/* Education Card */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-none p-6 hover:border-cyan-400/50 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-cyan-400/10 rounded-lg">
                  <GraduationCap className="text-cyan-400" size={24} />
                </div>
                <h3 
                  className="text-white font-semibold text-lg"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Education
                </h3>
              </div>
              {education.map((edu) => (
                <div key={edu.id}>
                  <h4 
                    className="text-cyan-400 font-medium"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {edu.degree}
                  </h4>
                  <p className="text-slate-300">{edu.institution}</p>
                  <p className="text-slate-500 text-sm">{edu.period}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Stats & Highlights */}
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {aboutMe.highlights.map((stat, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-slate-700 rounded-none p-6 text-center hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <div 
                    className="text-3xl font-bold text-cyan-400 mb-2"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {stat.value}
                  </div>
                  <p 
                    className="text-slate-400 text-sm"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              <div className="bg-slate-800/50 border border-slate-700 rounded-none p-6 hover:border-cyan-400/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-cyan-400/10 rounded-lg">
                    <Briefcase className="text-cyan-400" size={20} />
                  </div>
                  <span className="text-slate-400 text-sm uppercase tracking-wider">Current Position</span>
                </div>
                <p className="text-white font-medium">IT Support Specialist</p>
                <p className="text-slate-400 text-sm">Integrated Terminal Balongan</p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-none p-6 hover:border-cyan-400/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-cyan-400/10 rounded-lg">
                    <Users className="text-cyan-400" size={20} />
                  </div>
                  <span className="text-slate-400 text-sm uppercase tracking-wider">Community</span>
                </div>
                <p className="text-white font-medium">Tutor & Mentor</p>
                <p className="text-slate-400 text-sm">Komunitas Itgenic & Perpustakaan Indramayu</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
