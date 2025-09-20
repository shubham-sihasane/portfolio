import React, { useState, useEffect } from 'react';
import { Code2, Cloud, Settings, BarChart3, Terminal, Wrench } from 'lucide-react';
import { portfolioData } from '../data/mock';

const SkillsSection = ({ id }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('cloud');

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

  const { skills } = portfolioData;

  const categories = [
    { id: 'cloud', label: 'Cloud Platforms', icon: <Cloud className="w-5 h-5" />, data: skills.cloud },
    { id: 'devops', label: 'DevOps & CI/CD', icon: <Settings className="w-5 h-5" />, data: skills.devops },
    { id: 'infrastructure', label: 'Infrastructure', icon: <Code2 className="w-5 h-5" />, data: skills.infrastructure },
    { id: 'monitoring', label: 'Monitoring', icon: <BarChart3 className="w-5 h-5" />, data: skills.monitoring },
    { id: 'programming', label: 'Programming', icon: <Terminal className="w-5 h-5" />, data: skills.programming },
    { id: 'tools', label: 'Tools & Platforms', icon: <Wrench className="w-5 h-5" />, data: skills.tools }
  ];

  const SkillBar = ({ skill, index }) => (
    <div 
      className={`group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-medium text-slate-700 group-hover:text-blue-600 transition-colors duration-200">
          {skill.name}
        </span>
        <span className="text-sm text-slate-500 font-medium">
          {skill.level}%
        </span>
      </div>
      <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-1000 ease-out"
          style={{ 
            width: isVisible ? `${skill.level}%` : '0%',
            transitionDelay: `${index * 100 + 200}ms`
          }}
        />
      </div>
    </div>
  );

  return (
    <section id={id} className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-blue-300/20 to-indigo-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-br from-indigo-300/20 to-blue-400/20 rounded-full blur-3xl" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full border border-blue-200/30 mb-6">
            <Code2 className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-700">Technical Skills</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-light text-slate-800 mb-6">
            Expertise Across{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent font-semibold">
              Cloud Technologies
            </span>
          </h2>
          
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive expertise in modern cloud platforms, DevOps tools, and infrastructure technologies 
            that power today's scalable applications.
          </p>
        </div>

        {/* Category Tabs */}
        <div className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{ transitionDelay: '200ms' }}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-white shadow-lg border border-blue-200/50 text-blue-600'
                  : 'bg-white/50 backdrop-blur-sm border border-transparent text-slate-600 hover:bg-white hover:text-blue-600 hover:border-blue-200/30'
              }`}
            >
              {category.icon}
              <span className="ml-2 text-sm">{category.label}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="max-w-4xl mx-auto">
          <div className={`p-8 bg-white/70 backdrop-blur-sm rounded-3xl border border-slate-200/50 shadow-xl transition-all duration-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '400ms' }}>
            
            {/* Category Header */}
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white mr-4">
                {categories.find(cat => cat.id === activeCategory)?.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-800">
                  {categories.find(cat => cat.id === activeCategory)?.label}
                </h3>
                <p className="text-sm text-slate-600">
                  {categories.find(cat => cat.id === activeCategory)?.data.length} skills
                </p>
              </div>
            </div>

            {/* Skills List */}
            <div className="grid md:grid-cols-2 gap-8">
              {categories.find(cat => cat.id === activeCategory)?.data.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </div>
        </div>

        {/* Skills Summary */}
        <div className={`mt-16 grid md:grid-cols-3 gap-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '600ms' }}>
          
          <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-200/30">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
              <Cloud className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-semibold text-slate-800 mb-2">Multi-Cloud Expert</h4>
            <p className="text-slate-600 text-sm">
              Certified across AWS, Azure, and GCP with hands-on experience in hybrid cloud architectures
            </p>
          </div>

          <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-200/30">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
              <Settings className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-semibold text-slate-800 mb-2">DevOps Automation</h4>
            <p className="text-slate-600 text-sm">
              CI/CD pipeline design, container orchestration, and infrastructure automation specialist
            </p>
          </div>

          <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-200/30">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
              <BarChart3 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-semibold text-slate-800 mb-2">Monitoring & Analytics</h4>
            <p className="text-slate-600 text-sm">
              Comprehensive monitoring solutions with real-time alerting and performance optimization
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;