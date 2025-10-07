import React from 'react';
import { FileText, Shield, Search, AlertTriangle, CheckCircle2, Clock, Microscope, TrendingUp, Database } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: FileText,
      title: 'Invalidation Analysis',
      description: 'Expert verification of AI-generated invalidation searches and prior art analysis.',
      aiDrawback: 'AI may miss nuanced prior art or misinterpret claim scope',
      ourSolution: 'Domain experts ensure comprehensive prior art analysis with contextual understanding'
    },
    {
      icon: Shield,
      title: 'Claim Chart Analysis',
      description: 'Human-verified claim mapping and infringement analysis for accurate legal positioning.',
      aiDrawback: 'AI struggles with complex claim language and legal nuances',
      ourSolution: 'Legal experts provide precise claim interpretation and mapping accuracy'
    },
    {
      icon: Search,
      title: 'FTO Analysis',
      description: 'Freedom to Operate reports verified by experts to minimize business risks.',
      aiDrawback: 'AI may overlook jurisdiction-specific patent landscapes',
      ourSolution: 'Geographic and domain experts ensure comprehensive risk assessment'
    },
    {
      icon: AlertTriangle,
      title: 'Infringement Analysis',
      description: 'Expert-validated infringement assessments for confident business decisions.',
      aiDrawback: 'AI lacks understanding of real-world product implementations',
      ourSolution: 'Technical experts analyze actual product features against patent claims'
    },
    {
      icon: Shield,
      title: 'SEP Reports',
      description: 'Standard Essential Patent analysis with expert verification and FRAND considerations.',
      aiDrawback: 'AI misses complex standard relationships and licensing implications',
      ourSolution: 'Standards experts provide deep technical and commercial insights'
    },
    {
      icon: CheckCircle2,
      title: 'Patent Landscape',
      description: 'Comprehensive technology landscape analysis verified by domain specialists.',
      aiDrawback: 'AI generates generic landscapes without strategic insights',
      ourSolution: 'Strategic experts provide actionable competitive intelligence'
    },
    {
      icon: Microscope,
      title: 'Prior Art Search',
      description: 'Comprehensive prior art identification with expert validation and context.',
      aiDrawback: 'AI may miss relevant non-patent literature and obscure references',
      ourSolution: 'Research experts identify hidden prior art with deep domain knowledge'
    },
    {
      icon: TrendingUp,
      title: 'Novelty Search',
      description: 'Innovation assessment with expert evaluation of patentability prospects.',
      aiDrawback: 'AI cannot assess commercial viability and strategic value',
      ourSolution: 'Business experts evaluate market potential and competitive positioning'
    },
    {
      icon: Database,
      title: 'Market Research',
      description: 'Patent-driven market intelligence verified by industry specialists.',
      aiDrawback: 'AI lacks real-world market dynamics understanding',
      ourSolution: 'Market analysts provide actionable commercial insights and trends'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            What We <span className="text-blue-600">Verify</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transform AI-generated patent reports into reliable, actionable intelligence 
            with expert human verification across all patent analysis types.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="bg-blue-100 p-3 rounded-lg w-fit mb-6">
                  <IconComponent className="text-blue-600" size={24} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-400">
                    <p className="text-sm font-medium text-red-800 mb-1">AI Limitation:</p>
                    <p className="text-sm text-red-700">{service.aiDrawback}</p>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
                    <p className="text-sm font-medium text-green-800 mb-1">Our Solution:</p>
                    <p className="text-sm text-green-700">{service.ourSolution}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-blue-600 rounded-2xl p-8 text-center text-white">
          <div className="flex items-center justify-center mb-4">
            <Clock className="mr-3" size={32} />
            <h3 className="text-2xl font-bold">Why Choose Human Verification?</h3>
          </div>
          <p className="text-blue-100 text-lg mb-6 max-w-4xl mx-auto">
            While AI generates reports quickly, only human experts can provide the context, intuition, 
            and strategic thinking needed for reliable business decisions. Our verification ensures 
            accuracy without AI hallucinations.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-blue-700 p-6 rounded-xl">
              <p className="text-3xl font-bold">50%</p>
              <p className="text-blue-200">Cost Reduction</p>
            </div>
            <div className="bg-blue-700 p-6 rounded-xl">
              <p className="text-3xl font-bold">98%</p>
              <p className="text-blue-200">Accuracy Rate</p>
            </div>
            <div className="bg-blue-700 p-6 rounded-xl">
              <p className="text-3xl font-bold">2-3x</p>
              <p className="text-blue-200">Faster Results</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;