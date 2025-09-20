import React from 'react';
import { Heart, ArrowUp, Linkedin, Instagram, Github, Mail } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Footer = () => {
  const { personal, social } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' }
  ];

  const services = [
    'Cloud Architecture',
    'DevOps Automation',
    'CI/CD Implementation',
    'Infrastructure as Code',
    'Container Orchestration',
    'Cloud Migration'
  ];

  const socialIcons = {
    linkedin: <Linkedin className="w-5 h-5" />,
    instagram: <Instagram className="w-5 h-5" />,
    github: <Github className="w-5 h-5" />,
    mail: <Mail className="w-5 h-5" />
  };

  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600" />
      
      <div className="relative z-10">
        
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <div>
                  <div className="font-bold text-xl text-white">{personal.name}</div>
                  <div className="text-slate-300 text-sm">{personal.title}</div>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed mb-6">
                Transforming businesses through cloud-native solutions and DevOps excellence. 
                Let's build something amazing together.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {social.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-slate-800 hover:bg-gradient-to-br hover:from-blue-500 hover:to-indigo-600 rounded-lg flex items-center justify-center text-slate-300 hover:text-white transform hover:scale-110 transition-all duration-200"
                  >
                    {socialIcons[link.icon]}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-white mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-slate-300 hover:text-blue-400 transition-colors duration-200 text-sm"
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-white mb-6">Services</h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index} className="text-slate-300 text-sm">
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-semibold text-white mb-6">Get in Touch</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-slate-400 mb-1">Email</div>
                  <a 
                    href={`mailto:${personal.email}`}
                    className="text-slate-300 hover:text-blue-400 transition-colors duration-200 text-sm"
                  >
                    {personal.email}
                  </a>
                </div>
                <div>
                  <div className="text-sm text-slate-400 mb-1">Location</div>
                  <div className="text-slate-300 text-sm">{personal.location}</div>
                </div>
                <div>
                  <div className="text-sm text-slate-400 mb-1">Availability</div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                    <span className="text-green-400 text-sm">{personal.availability}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex md:flex-row flex-col items-center justify-between">
              
              <div className="flex items-center text-slate-400 text-sm mb-4 md:mb-0">
                <span>© 2025 {personal.name}. Made with</span>
                <Heart className="w-4 h-4 text-red-500 mx-1 fill-current" />
                <span>and lots of ☕</span>
              </div>

              <div className="flex items-center space-x-6">
                <button
                  onClick={scrollToTop}
                  className="flex items-center text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200 group"
                >
                  <span className="mr-2">Back to top</span>
                  <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-200" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;