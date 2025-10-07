import React, { useState, useEffect } from 'react';
import { Upload, Users, CheckCircle, FileText, ArrowRight } from 'lucide-react';

const ProcessSection = () => {
  const [activeStep, setActiveStep] = useState(0);
  
  const steps = [
    {
      icon: Upload,
      title: 'Share AI Report',
      description: 'Upload your AI-generated patent report through our secure platform',
      details: 'Simply upload your AI-generated report in any format (PDF, DOC, etc.). Our system immediately assigns it to the most qualified domain expert.',
      color: 'bg-blue-500'
    },
    {
      icon: Users,
      title: 'Domain Expert Analysis',
      description: 'Our specialists review and verify every aspect with human intelligence',
      details: 'Domain experts with 10+ years experience analyze your report, checking for accuracy, context, and strategic insights that AI might miss.',
      color: 'bg-green-500'
    },
    {
      icon: CheckCircle,
      title: 'Quality Verification',
      description: 'Multi-layer quality checks ensure reliability and accuracy',
      details: 'Our quality assurance team performs final verification, ensuring all analysis meets our rigorous standards for business-critical decisions.',
      color: 'bg-purple-500'
    },
    {
      icon: FileText,
      title: 'Final Verified Report',
      description: 'Receive actionable, expert-verified report ready for business decisions',
      details: 'Get your comprehensive report with expert annotations, strategic recommendations, and confidence ratings for each finding.',
      color: 'bg-orange-500'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Our <span className="text-blue-600">Process</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From AI-generated reports to expert-verified intelligence in just 4 simple steps. 
            Sit back and relax while our experts handle the verification.
          </p>
        </div>

        {/* Process Flow Animation */}
        <div className="relative mb-16">
          <div className="flex justify-between items-center mb-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 cursor-pointer ${
                      activeStep === index ? step.color + ' scale-110 shadow-lg' : 'bg-gray-200'
                    }`}
                    onClick={() => setActiveStep(index)}
                  >
                    <IconComponent 
                      className={activeStep === index ? 'text-white' : 'text-gray-600'} 
                      size={24} 
                    />
                  </div>
                  <p className={`mt-2 text-sm font-medium transition-colors duration-300 ${
                    activeStep === index ? 'text-blue-600' : 'text-gray-500'
                  }`}>
                    Step {index + 1}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Connection Lines */}
          <div className="absolute top-8 left-0 w-full h-0.5 bg-gray-200 -z-10">
            <div 
              className="h-full bg-blue-500 transition-all duration-500"
              style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
            />
          </div>

          {/* Arrows */}
          <div className="flex justify-between items-center absolute top-6 left-0 w-full -z-5">
            {steps.slice(0, -1).map((_, index) => (
              <div key={index} className="flex-1 flex justify-end pr-8">
                <ArrowRight 
                  className={`transition-colors duration-300 ${
                    activeStep > index ? 'text-blue-500' : 'text-gray-300'
                  }`} 
                  size={20} 
                />
              </div>
            ))}
          </div>
        </div>

        {/* Step Details */}
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {steps[activeStep].title}
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                {steps[activeStep].description}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {steps[activeStep].details}
              </p>
              
              <div className="mt-8 flex space-x-4">
                {activeStep > 0 && (
                  <button
                    onClick={() => setActiveStep(activeStep - 1)}
                    className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200"
                  >
                    Previous
                  </button>
                )}
                {activeStep < steps.length - 1 && (
                  <button
                    onClick={() => setActiveStep(activeStep + 1)}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center"
                  >
                    Next Step
                    <ArrowRight className="ml-2" size={16} />
                  </button>
                )}
              </div>
            </div>

            <div className="relative">
              <img
                src={activeStep % 2 === 0 
                  ? "https://images.unsplash.com/photo-1706696950760-4ee1d997bb51" 
                  : "https://images.unsplash.com/photo-1577760258779-e787a1733016"
                }
                alt={steps[activeStep].title}
                className="rounded-xl shadow-lg w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl" />
            </div>
          </div>
        </div>

        {/* Timeline Stats */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Typical Timeline</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500">
              <p className="text-3xl font-bold text-blue-600">24hrs</p>
              <p className="text-gray-600">Initial Review</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500">
              <p className="text-3xl font-bold text-green-600">2-3 Days</p>
              <p className="text-gray-600">Expert Analysis</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-500">
              <p className="text-3xl font-bold text-purple-600">1 Day</p>
              <p className="text-gray-600">Quality Check</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-orange-500">
              <p className="text-3xl font-bold text-orange-600">≤5 Days</p>
              <p className="text-gray-600">Total Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;