import React from 'react';
import { Code, Wrench, Users, Brain } from 'lucide-react';
import { skills } from '../data/mockData';

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p 
            className="text-cyan-400 text-sm uppercase tracking-widest mb-4"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            What I Bring
          </p>
          <h2 
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Skills & Expertise
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-cyan-400/10 rounded-lg">
                <Code className="text-cyan-400" size={24} />
              </div>
              <h3 
                className="text-2xl font-semibold text-white"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Technical Skills
              </h3>
            </div>

            <div className="space-y-6">
              {skills.technical.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span 
                      className="text-slate-300"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {skill.name}
                    </span>
                    <span 
                      className="text-cyan-400"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-cyan-400/10 rounded-lg">
                <Brain className="text-cyan-400" size={24} />
              </div>
              <h3 
                className="text-2xl font-semibold text-white"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Soft Skills
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {skills.soft.map((skill, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-slate-700 rounded-none p-4 hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300 text-center"
                >
                  <span 
                    className="text-slate-300"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {skill}
                  </span>
                </div>
              ))}
            </div>

            {/* Tools & Technologies */}
            <div className="mt-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-cyan-400/10 rounded-lg">
                  <Wrench className="text-cyan-400" size={24} />
                </div>
                <h3 
                  className="text-xl font-semibold text-white"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Tools & Technologies
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {['Windows', 'Linux', 'VS Code', 'Git', 'MySQL', 'Cisco', 'Office 365', 'Photoshop'].map((tool, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-slate-800/50 border border-slate-700 text-slate-300 text-sm rounded-none hover:border-cyan-400/50 transition-colors"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
