import React, { useState, useEffect } from 'react';
import { Briefcase, MapPin, Calendar, ChevronRight, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/mock';

const ExperienceSection = ({ id }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [expandedCard, setExpandedCard] = useState(null);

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

  const { experience } = portfolioData;

  const toggleCard = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section id={id} className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50/30 to-blue-50/20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full border border-blue-200/30 mb-6">
            <Briefcase className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-700">Professional Journey</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-light text-slate-800 mb-6">
            Building Excellence{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent font-semibold">
              Step by Step
            </span>
          </h2>
          
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            My professional journey spans multiple roles across leading organizations, 
            each contributing to my expertise in cloud technologies and DevOps practices.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-indigo-300 to-blue-200 transform md:-translate-x-1/2" />

          {/* Experience Cards */}
          <div className="space-y-12">
            {experience.map((exp, index) => (
              <div 
                key={exp.id}
                className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full border-4 border-white shadow-lg transform md:-translate-x-1/2 z-10" />

                {/* Card */}
                <div className={`ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:ml-auto'} md:w-1/2`}>
                  <div 
                    className={`group p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer ${
                      expandedCard === index ? 'ring-2 ring-blue-300' : ''
                    }`}
                    onClick={() => toggleCard(index)}
                  >
                    
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                        <h3 className="text-xl font-semibold text-slate-800 group-hover:text-blue-600 transition-colors duration-200 mb-1">
                          {exp.title}
                        </h3>
                        <div className="text-lg font-medium text-blue-600 mb-2">
                          {exp.company}
                        </div>
                        
                        {/* Meta Info */}
                        <div className={`flex flex-wrap gap-4 text-sm text-slate-500 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {exp.period}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {exp.location}
                          </div>
                        </div>
                      </div>
                      
                      <ChevronRight 
                        className={`w-5 h-5 text-slate-400 ml-4 transition-transform duration-200 ${
                          expandedCard === index ? 'rotate-90' : ''
                        }`}
                      />
                    </div>

                    {/* Description */}
                    <p className={`text-slate-600 mb-4 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                      {exp.description}
                    </p>

                    {/* Expandable Achievements */}
                    <div className={`transition-all duration-300 overflow-hidden ${
                      expandedCard === index ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="pt-4 border-t border-slate-200/50">
                        <h4 className={`font-medium text-slate-800 mb-3 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                          Key Achievements:
                        </h4>
                        <ul className={`space-y-2 text-sm text-slate-600 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                          {exp.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className={`flex items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                              <div className={`w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0 ${index % 2 === 0 ? 'md:ml-2' : 'md:mr-2'}`} />
                              <span className={index % 2 === 0 ? 'md:mr-2' : 'md:ml-2'}>
                                {achievement}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Expand/Collapse Hint */}
                    <div className={`mt-4 text-xs text-slate-400 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                      Click to {expandedCard === index ? 'collapse' : 'expand'} details
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Career Highlights */}
        <div className={`mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${experience.length * 200}ms` }}>
          
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200/30">
            <div className="text-3xl font-bold text-blue-600 mb-2">6+</div>
            <div className="text-sm font-medium text-slate-700">Years Experience</div>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border border-indigo-200/30">
            <div className="text-3xl font-bold text-indigo-600 mb-2">50+</div>
            <div className="text-sm font-medium text-slate-700">Projects Delivered</div>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-200/30">
            <div className="text-3xl font-bold text-purple-600 mb-2">4</div>
            <div className="text-sm font-medium text-slate-700">Companies</div>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200/30">
            <div className="text-3xl font-bold text-green-600 mb-2">15+</div>
            <div className="text-sm font-medium text-slate-700">Team Members Led</div>
          </div>
        </div>

        {/* CTA */}
        <div className={`mt-16 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${(experience.length + 1) * 200}ms` }}>
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium rounded-xl hover:from-blue-700 hover:to-indigo-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl cursor-pointer"
               onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            <span>Ready to Work Together?</span>
            <ExternalLink className="w-4 h-4 ml-2" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;