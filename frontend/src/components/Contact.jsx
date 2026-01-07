import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Youtube, Globe } from 'lucide-react';
import { personalInfo } from '../data/mockData';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission (mock)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setSubmitStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
    
    setTimeout(() => setSubmitStatus(null), 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`
    },
    {
      icon: Phone,
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
      href: null
    },
    {
      icon: Globe,
      label: 'Website',
      value: personalInfo.website,
      href: `https://${personalInfo.website}`
    }
  ];

  return (
    <section id="contact" className="py-24" style={{ background: 'linear-gradient(180deg, #112240 0%, #0a192f 100%)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p 
            className="text-cyan-400 text-sm uppercase tracking-widest mb-4"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Get In Touch
          </p>
          <h2 
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Contact Me
          </h2>
          <p 
            className="text-slate-400 max-w-xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Tertarik untuk berkolaborasi atau memiliki pertanyaan? Jangan ragu untuk menghubungi saya!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 
              className="text-xl font-semibold text-white mb-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Contact Information
            </h3>
            
            <div className="space-y-4 mb-8">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-slate-800/50 border border-slate-700 rounded-none hover:border-cyan-400/50 transition-all duration-300"
                >
                  <div className="p-3 bg-cyan-400/10 rounded-lg">
                    <item.icon className="text-cyan-400" size={20} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm uppercase tracking-wider" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {item.label}
                    </p>
                    {item.href ? (
                      <a 
                        href={item.href}
                        target={item.label === 'Website' ? '_blank' : undefined}
                        rel={item.label === 'Website' ? 'noopener noreferrer' : undefined}
                        className="text-slate-300 hover:text-cyan-400 transition-colors"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-slate-300" style={{ fontFamily: "'Inter', sans-serif" }}>
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <h3 
              className="text-xl font-semibold text-white mb-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Follow Me
            </h3>
            <div className="flex gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-800/50 border border-slate-700 rounded-none text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-1"
              >
                <Github size={24} />
              </a>
              <a
                href={personalInfo.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-800/50 border border-slate-700 rounded-none text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-1"
              >
                <Youtube size={24} />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 
              className="text-xl font-semibold text-white mb-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Send a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="name" 
                  className="block text-slate-400 text-sm uppercase tracking-wider mb-2"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-none text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label 
                  htmlFor="email" 
                  className="block text-slate-400 text-sm uppercase tracking-wider mb-2"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-none text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label 
                  htmlFor="message" 
                  className="block text-slate-400 text-sm uppercase tracking-wider mb-2"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-none text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-cyan-400 text-slate-900 font-semibold rounded-none hover:bg-cyan-300 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <p className="text-emerald-400 text-center" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Pesan berhasil dikirim! (Demo - tidak ada backend)
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
