import React from 'react';
import { Calendar, Building2, ChevronRight } from 'lucide-react';
import { experiences } from '../data/mockData';

const Experience = () => {
  return (
    <section id="experience" className="py-24" style={{ background: 'linear-gradient(180deg, #0a192f 0%, #112240 100%)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p 
            className="text-cyan-400 text-sm uppercase tracking-widest mb-4"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            My Journey
          </p>
          <h2 
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Work Experience
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-slate-700" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full border-4 border-slate-900 z-10" />

                {/* Content Card */}
                <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="bg-slate-800/50 border border-slate-700 rounded-none p-6 hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span 
                          className={`inline-block px-3 py-1 text-xs uppercase tracking-wider rounded-none mb-3 ${
                            exp.type === 'Full-time' 
                              ? 'bg-cyan-400/10 text-cyan-400 border border-cyan-400/30' 
                              : 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/30'
                          }`}
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {exp.type}
                        </span>
                        <h3 
                          className="text-xl font-semibold text-white mb-1"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 text-slate-400">
                          <Building2 size={16} />
                          <span className="text-sm">{exp.company}</span>
                        </div>
                      </div>
                    </div>

                    {/* Period */}
                    <div className="flex items-center gap-2 text-cyan-400 mb-4">
                      <Calendar size={16} />
                      <span 
                        className="text-sm"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {exp.period}
                      </span>
                    </div>

                    {/* Responsibilities */}
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-300 text-sm">
                          <ChevronRight className="text-cyan-400 mt-0.5 flex-shrink-0" size={16} />
                          <span style={{ fontFamily: "'Inter', sans-serif" }}>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
