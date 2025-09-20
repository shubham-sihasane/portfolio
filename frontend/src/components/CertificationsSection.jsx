import React, { useState, useEffect } from 'react';
import { Award, ExternalLink, Calendar, Shield } from 'lucide-react';
import { portfolioData } from '../data/mock';

const CertificationsSection = ({ id }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCert, setHoveredCert] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById(id);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [id]);

  const { certifications } = portfolioData;

  const getProviderLogo = (provider) => {
    const logos = {
      'Amazon Web Services': 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
      'Microsoft': 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
      'HashiCorp': 'https://www.datocms-assets.com/2885/1620155116-brandhcterraformverticalcolor.svg'
    };
    return logos[provider] || '/api/placeholder/100/40';
  };

  const CertificationCard = ({ cert, index }) => (
    <div 
      className={`group relative bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
      onMouseEnter={() => setHoveredCert(cert.id)}
      onMouseLeave={() => setHoveredCert(null)}
    >
      {/* Header Gradient */}
      <div className="h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600" />
      
      <div className="p-6">
        {/* Certification Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform duration-200">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600 transition-colors duration-200 leading-tight">
                {cert.name}
              </h3>
              <p className="text-blue-600 font-medium text-sm">{cert.provider}</p>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors duration-200" />
        </div>

        {/* Provider Logo */}
        <div className="mb-4 h-8 flex items-center">
          <div className="text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded font-medium">
            Official Certification
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <div className="flex items-center text-slate-500 mb-1">
              <Calendar className="w-4 h-4 mr-1" />
              <span className="text-xs font-medium">Issued</span>
            </div>
            <div className="text-sm font-medium text-slate-800">{cert.issueDate}</div>
          </div>
          <div>
            <div className="flex items-center text-slate-500 mb-1">
              <Shield className="w-4 h-4 mr-1" />
              <span className="text-xs font-medium">Expires</span>
            </div>
            <div className={`text-sm font-medium ${cert.expiryDate === 'Lifetime' ? 'text-green-600' : 'text-slate-800'}`}>
              {cert.expiryDate}
            </div>
          </div>
        </div>

        {/* Credential ID */}
        <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200/30">
          <div className="text-xs font-medium text-blue-700 mb-1">Credential ID:</div>
          <div className="text-xs text-slate-700 font-mono break-all">{cert.credentialId}</div>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
        
        {/* View Button on Hover */}
        <div className={`absolute bottom-4 right-4 transition-all duration-300 ${hoveredCert === cert.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
          <button 
            onClick={() => window.open(cert.link, '_blank')}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg"
          >
            Verify
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <section id={id} className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50/30 to-blue-50/20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full border border-blue-200/30 mb-6">
            <Award className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-700">Certifications</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-light text-slate-800 mb-6">
            Industry-Recognized{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent font-semibold">
              Expertise
            </span>
          </h2>
          
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Continuously investing in professional development with certifications from leading 
            cloud providers and technology vendors.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
          {certifications.map((cert, index) => (
            <CertificationCard key={cert.id} cert={cert} index={index} />
          ))}
        </div>

        {/* Certification Stats */}
        <div className={`grid md:grid-cols-4 gap-6 mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${certifications.length * 150}ms` }}>
          
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200/30">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white mx-auto mb-3">
              <Award className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-blue-600 mb-1">10+</div>
            <div className="text-sm font-medium text-slate-700">Total Certifications</div>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border border-indigo-200/30">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white mx-auto mb-3">
              <Shield className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-indigo-600 mb-1">AWS</div>
            <div className="text-sm font-medium text-slate-700">Cloud Expert</div>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-200/30">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center text-white mx-auto mb-3">
              <Award className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-purple-600 mb-1">Multi</div>
            <div className="text-sm font-medium text-slate-700">Cloud Certified</div>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200/30">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-white mx-auto mb-3">
              <Calendar className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-green-600 mb-1">Active</div>
            <div className="text-sm font-medium text-slate-700">Continuous Learning</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${(certifications.length + 1) * 150}ms` }}>
          <div className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl border border-blue-200/30 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">
              Verified Expertise You Can Trust
            </h3>
            <p className="text-slate-600 mb-6">
              All certifications are current and verifiable through official vendor platforms. 
              Click on any certification to view the official credential.
            </p>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium rounded-xl hover:from-blue-700 hover:to-indigo-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <span>Discuss Your Project</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;