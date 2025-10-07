import React from 'react';
import { Check, Star, ArrowRight, Phone } from 'lucide-react';

const PricingSection = () => {
  const pricingTiers = [
    {
      name: 'Essential Verification',
      price: '$499',
      period: '/report',
      description: 'Perfect for individual reports and small projects',
      features: [
        'AI Report Verification by Domain Expert',
        'Quality Assurance Review',
        'Basic Error Detection & Correction',
        'Standard Turnaround (3-5 Days)',
        'Email Support',
        'PDF Report with Expert Annotations',
        'Confidence Rating for Each Finding',
        'Basic Prior Art Validation'
      ],
      isPopular: false,
      ctaText: 'Get Started',
      ctaAction: 'contact'
    },
    {
      name: 'Professional Assurance',
      price: '$799',
      period: '/report',
      description: 'Comprehensive verification with strategic insights',
      features: [
        'Everything in Essential Verification',
        'Senior Expert Review (10+ Years Experience)',
        'Strategic Business Recommendations',
        'Competitive Intelligence Analysis',
        'Priority Turnaround (1-2 Days)',
        'Phone & Email Support',
        'Executive Summary with Key Insights',
        'Risk Assessment & Mitigation Strategies',
        'Market Positioning Analysis',
        'Follow-up Consultation Call (30 min)'
      ],
      isPopular: true,
      ctaText: 'Choose Professional',
      ctaAction: 'contact'
    },
    {
      name: 'Enterprise Partnership',
      price: 'Custom',
      period: '',
      description: 'Tailored solutions for large organizations',
      features: [
        'All Professional Features Included',
        'Dedicated Expert Team Assignment',
        'Custom Workflows & Processes',
        'Bulk Report Processing Discounts',
        'Same-Day Turnaround Available',
        'Dedicated Account Manager',
        'Custom Integration with Your Systems',
        'Regular Strategy Review Sessions',
        'Training & Best Practices Workshops',
        'SLA with Guaranteed Response Times'
      ],
      isPopular: false,
      ctaText: 'Contact Sales',
      ctaAction: 'contact'
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Choose Your <span className="text-blue-600">Verification Level</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From essential verification to enterprise partnerships - 
            we have the right solution for your patent intelligence needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${
                tier.isPopular ? 'border-blue-500 scale-105' : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              {tier.isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center">
                    <Star className="mr-1" size={16} />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                <p className="text-gray-600 mb-6">{tier.description}</p>
                
                <div className="flex items-baseline mb-8">
                  <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                  <span className="text-lg text-gray-600 ml-1">{tier.period}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="text-green-500 mr-3 mt-0.5 flex-shrink-0" size={20} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={scrollToContact}
                  className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center ${
                    tier.isPopular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {tier.ctaText}
                  <ArrowRight className="ml-2" size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise Contact CTA */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 text-center">
          <div className="max-w-3xl mx-auto">
            <Phone className="text-blue-600 mx-auto mb-4" size={48} />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-gray-700 mb-6">
              Our enterprise partnerships are designed around your specific needs. 
              Let's discuss volume discounts, custom workflows, and dedicated expert teams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={scrollToContact}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Contact Sales Team
              </button>
              <a
                href="tel:+916283268638"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 border border-blue-600"
              >
                Call +91-6283268638
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;