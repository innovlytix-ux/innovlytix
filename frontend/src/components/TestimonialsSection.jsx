import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Dr. Sarah Johnson',
      company: 'TechLaw Partners',
      role: 'Senior Patent Attorney',
      quote: 'Innovlytix transformed our patent analysis workflow. Their expert verification caught critical issues that our AI tools completely missed. The quality of insights has dramatically improved our client advisory services.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b402?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Michael Chen',
      company: 'Innovation Corp',
      role: 'R&D Director',
      quote: 'The speed and accuracy of Innovlytix verification services helped us make confident IP decisions in highly competitive markets. Their expert team identified strategic opportunities we would have missed.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Emma Rodriguez',
      company: 'StartupLegal Advisors',
      role: 'IP Consultant',
      quote: 'Cost-effective solution that perfectly combines AI efficiency with human expertise. Innovlytix has become our go-to partner for patent verification - a true game changer for our clients.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Dr. James Wilson',
      company: 'BioTech Innovations',
      role: 'Chief Technology Officer',
      quote: 'Working with Innovlytix for our pharmaceutical patent landscape analysis was exceptional. Their domain experts provided insights that directly influenced our R&D strategy and saved us millions in potential conflicts.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Lisa Thompson',
      company: 'Global Manufacturing Inc',
      role: 'IP Strategy Manager',
      quote: 'The Enterprise Partnership with Innovlytix has streamlined our entire IP verification process. Their dedicated team understands our business needs and consistently delivers actionable intelligence.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'David Park',
      company: 'Semiconductor Solutions',
      role: 'Patent Portfolio Manager',
      quote: 'Innovlytix expert verification revealed critical prior art that AI missed in our freedom-to-operate analysis. Their thorough approach saved us from a potential $50M licensing dispute.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  const renderStars = (rating) => {
    return [...Array(rating)].map((_, i) => (
      <Star key={i} className="text-yellow-400 fill-current" size={16} />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            What Our <span className="text-blue-600">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trusted by 500+ clients worldwide for expert patent report verification and actionable business intelligence.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-20 h-20 rounded-full object-cover shadow-lg"
                />
              </div>
              
              <div className="flex-grow">
                <Quote className="text-blue-600 mb-4" size={32} />
                <blockquote className="text-xl text-gray-700 leading-relaxed mb-6">
                  "{testimonials[currentIndex].quote}"
                </blockquote>
                
                <div className="flex items-center mb-4">
                  {renderStars(testimonials[currentIndex].rating)}
                </div>
                
                <div>
                  <p className="font-bold text-gray-900 text-lg">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-blue-600 font-medium">
                    {testimonials[currentIndex].role}
                  </p>
                  <p className="text-gray-600">
                    {testimonials[currentIndex].company}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200 text-gray-600 hover:text-blue-600"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200 text-gray-600 hover:text-blue-600"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentIndex ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">500+</p>
            <p className="text-gray-600">Happy Clients</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">5000+</p>
            <p className="text-gray-600">Reports Verified</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">98%</p>
            <p className="text-gray-600">Client Satisfaction</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">10+</p>
            <p className="text-gray-600">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;