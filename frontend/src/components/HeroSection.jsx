import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Transform Your 
                <span className="text-blue-600"> AI Reports</span> into 
                <span className="text-blue-600"> Actionable Business Intelligence</span>
              </h1>
              <p className="text-xl text-gray-600 mt-6 leading-relaxed">
                Convert AI-generated patent reports into reliable, expert-verified insights. 
                Our domain experts ensure accuracy and reliability so you can make confident business decisions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToContact}
                className="group bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all duration-200 flex items-center justify-center"
              >
                Start Your Project
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={20} />
              </button>
              <div className="text-center sm:text-left">
                <p className="text-2xl font-bold text-blue-600">$499/Report</p>
                <p className="text-sm text-gray-600">Expert-verified results</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-500" size={24} />
                <span className="text-gray-700 font-medium">50% Cost Reduction</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-500" size={24} />
                <span className="text-gray-700 font-medium">Expert Verified</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-500" size={24} />
                <span className="text-gray-700 font-medium">10+ Years Experience</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c"
                alt="Expert collaboration"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-6 rounded-xl shadow-lg z-20">
              <p className="text-sm font-semibold">Trusted by 500+ Clients</p>
              <p className="text-2xl font-bold">10 Years</p>
              <p className="text-sm">of Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;