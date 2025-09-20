import React, { useState, useEffect } from 'react';
import { User, Target, Award, Coffee } from 'lucide-react';
import { portfolioData } from '../data/mock';

const AboutSection = ({ id }) => {
  const [isVisible, setIsVisible] = useState(false);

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

  const { personal } = portfolioData;

  const highlights = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Mission-Driven",
      description: "Passionate about transforming businesses through cloud technology and DevOps excellence"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Certified Expert",
      description: "AWS Solutions Architect Associate, Terraform Associate, and 10+ industry certifications"
    },
    {
      icon: <Coffee className="w-6 h-6" />,
      title: "Always Learning",
      description: "Constantly exploring new technologies and sharing knowledge with the tech community"
    }
  ];

  return (
    <section id={id} className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 to-blue-50/30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full border border-blue-200/30 mb-6">
            <User className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-700">About Me</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-light text-slate-800 mb-6">
            Crafting Cloud Solutions with{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent font-semibold">
              Precision & Passion
            </span>
          </h2>
          
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            With over 6 years of experience in cloud architecture and DevOps engineering, I specialize in 
            building scalable, reliable, and secure cloud infrastructure that drives business growth.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Story */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '200ms' }}>
            
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-slate-800">My Journey</h3>
              
              <div className="prose prose-lg text-slate-600 space-y-4">
                <p>
                  Starting as an Associate Software Engineer at Accenture, I discovered my passion for 
                  cloud technologies and DevOps practices. This journey led me to specialize in designing 
                  and implementing robust cloud solutions that transform how businesses operate.
                </p>
                
                <p>
                  Currently serving as a System Analyst at TCS, I lead cloud migration projects and 
                  architect scalable infrastructure solutions for Fortune 500 clients. My expertise 
                  spans across AWS, Azure, and GCP, with deep knowledge in containerization, 
                  orchestration, and automation.
                </p>
                
                <p>
                  Beyond my professional work, I'm the founder of "Happywala Engineer," where I create 
                  educational content and mentor aspiring cloud engineers, giving back to the community 
                  that supported my growth.
                </p>
              </div>
            </div>

            {/* Personal Info Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">Location</div>
                <div className="text-slate-800 font-medium">{personal.location}</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">Languages</div>
                <div className="text-slate-800 font-medium">{personal.languages.join(', ')}</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">Experience</div>
                <div className="text-slate-800 font-medium">6+ Years</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">Availability</div>
                <div className="text-green-600 font-medium">{personal.availability}</div>
              </div>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`} style={{ transitionDelay: '400ms' }}>
            
            <div className="space-y-6">
              {highlights.map((item, index) => (
                <div 
                  key={index}
                  className={`group p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200/50 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                  style={{ transitionDelay: `${600 + index * 100}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-200">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                        {item.title}
                      </h4>
                      <p className="text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200/30">
              <h4 className="text-lg font-semibold text-slate-800 mb-3">Let's Build Something Amazing</h4>
              <p className="text-slate-600 mb-4">
                Ready to take your infrastructure to the next level? Let's discuss how I can help your team achieve scalable, reliable cloud solutions.
              </p>
              <button 
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium rounded-xl hover:from-blue-700 hover:to-indigo-800 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;