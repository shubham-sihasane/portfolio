import React, { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { portfolioData } from '../data/mock';

const TestimonialsSection = ({ id }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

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

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const { testimonials } = portfolioData;

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const TestimonialCard = ({ testimonial, isActive, index }) => (
    <div 
      className={`transition-all duration-700 ${
        isActive 
          ? 'opacity-100 scale-100 translate-x-0' 
          : 'opacity-0 scale-95 translate-x-4'
      } ${isVisible ? '' : 'opacity-0 translate-y-10'}`}
      style={{ 
        transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
        position: isActive ? 'relative' : 'absolute',
        visibility: isActive ? 'visible' : 'hidden'
      }}
    >
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl border border-slate-200/50 shadow-xl p-8 max-w-4xl mx-auto">
        
        {/* Quote Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center">
            <Quote className="w-8 h-8 text-white" />
          </div>
        </div>

        {/* Star Rating */}
        <div className="flex justify-center mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
          ))}
        </div>

        {/* Testimonial Content */}
        <blockquote className="text-lg md:text-xl text-slate-700 text-center leading-relaxed mb-8 italic">
          "{testimonial.content}"
        </blockquote>

        {/* Author */}
        <div className="flex items-center justify-center">
          <img 
            src={testimonial.avatar} 
            alt={testimonial.name}
            className="w-12 h-12 rounded-full mr-4 border-2 border-white shadow-md"
          />
          <div className="text-center">
            <div className="font-semibold text-slate-800">{testimonial.name}</div>
            <div className="text-sm text-blue-600">{testimonial.role}</div>
            <div className="text-sm text-slate-500">{testimonial.company}</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id={id} className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-40 left-10 w-72 h-72 bg-gradient-to-br from-blue-300/20 to-indigo-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-10 w-72 h-72 bg-gradient-to-br from-indigo-300/20 to-blue-400/20 rounded-full blur-3xl" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full border border-blue-200/30 mb-6">
            <Quote className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-700">Testimonials</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-light text-slate-800 mb-6">
            What Colleagues{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent font-semibold">
              Say About Me
            </span>
          </h2>
          
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Feedback from team members, managers, and colleagues who have worked with me 
            on various cloud and DevOps projects.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* Navigation Buttons */}
          <button 
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full border border-slate-200/50 shadow-lg hover:shadow-xl flex items-center justify-center text-slate-600 hover:text-blue-600 transition-all duration-200 hover:scale-110"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button 
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full border border-slate-200/50 shadow-lg hover:shadow-xl flex items-center justify-center text-slate-600 hover:text-blue-600 transition-all duration-200 hover:scale-110"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Testimonial Cards */}
          <div className="relative min-h-[400px] flex items-center">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard 
                key={testimonial.id}
                testimonial={testimonial}
                isActive={index === currentIndex}
                index={index}
              />
            ))}
          </div>

          {/* Dots Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentIndex 
                    ? 'bg-blue-600 scale-125' 
                    : 'bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Testimonial Stats */}
        <div className={`mt-20 grid md:grid-cols-3 gap-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '800ms' }}>
          
          <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-200/30">
            <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
            <div className="text-sm font-medium text-slate-700">Positive Feedback</div>
            <div className="text-xs text-slate-500 mt-1">From all team members</div>
          </div>

          <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-200/30">
            <div className="text-3xl font-bold text-indigo-600 mb-2">4+</div>
            <div className="text-sm font-medium text-slate-700">Industry Leaders</div>
            <div className="text-xs text-slate-500 mt-1">Recommend my work</div>
          </div>

          <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-200/30">
            <div className="text-3xl font-bold text-green-600 mb-2">6+</div>
            <div className="text-sm font-medium text-slate-700">Years Trusted</div>
            <div className="text-xs text-slate-500 mt-1">By enterprise clients</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className={`mt-16 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '1000ms' }}>
          <div className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl border border-blue-200/30 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">
              Ready to Join My Network of Satisfied Clients?
            </h3>
            <p className="text-slate-600 mb-6">
              Let's discuss how I can help your team achieve similar results with reliable, 
              scalable cloud solutions.
            </p>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium rounded-xl hover:from-blue-700 hover:to-indigo-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;