import React from 'react';
import { Users, Award, Target, TrendingUp } from 'lucide-react';

const AboutSection = () => {
  const stats = [
    { icon: Users, label: 'Expert Analysts', value: '50+' },
    { icon: Award, label: 'Years Experience', value: '10+' },
    { icon: Target, label: 'Reports Verified', value: '5000+' },
    { icon: TrendingUp, label: 'Client Success Rate', value: '98%' }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              About <span className="text-blue-600">Innovlytix</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              For over 10 years, Innovlytix has been the trusted partner for patent professionals 
              worldwide. We bridge the gap between AI-generated patent reports and actionable business 
              intelligence through expert human verification.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Target className="text-blue-600" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Domain Expertise</h3>
                  <p className="text-gray-600">Our experts span every technology domain, ensuring comprehensive analysis.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Award className="text-blue-600" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Proven Track Record</h3>
                  <p className="text-gray-600">10 years of delivering actionable patent intelligence with 98% client satisfaction.</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952"
              alt="Expert team collaboration"
              className="rounded-2xl shadow-xl w-full h-96 object-cover mb-8"
            />
            
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="text-center p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors duration-200">
                    <IconComponent className="text-blue-600 mx-auto mb-2" size={32} />
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;