import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { mockData } from '../mock';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    reportType: '',
    pricingTier: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submissionId, setSubmissionId] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitError('');

    try {
      const response = await axios.post(`${API}/contact-submission`, formData);
      
      if (response.data.success) {
        setIsSubmitted(true);
        setSubmissionId(response.data.submissionId);
        
        // Keep success state for 5 seconds, then reset
        setTimeout(() => {
          setIsSubmitted(false);
          setSubmissionId('');
          setFormData({
            name: '',
            email: '',
            phone: '',
            company: '',
            reportType: '',
            pricingTier: '',
            message: ''
          });
        }, 5000);
      } else {
        setSubmitError(response.data.message || 'Submission failed. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      if (error.response?.data?.message) {
        setSubmitError(error.response.data.message);
      } else if (error.response?.status === 422) {
        setSubmitError('Please check your form data and try again.');
      } else {
        setSubmitError('Network error. Please check your connection and try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const reportTypes = [
    'Invalidation Analysis',
    'Claim Chart Analysis',
    'FTO Analysis',
    'Infringement Analysis',
    'SEP Reports',
    'Patent Landscape',
    'Prior Art Search',
    'Novelty Search',
    'Market Research',
    'Other'
  ];

  const pricingTiers = [
    'Essential Verification ($499)',
    'Professional Assurance ($799)',
    'Enterprise Partnership (Custom)'
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to <span className="text-blue-600">Get Started?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transform your AI-generated patent reports into reliable, actionable intelligence. 
            Share your project details and we'll start working on it immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-8 shadow-lg h-fit">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Phone className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Phone</p>
                    <p className="text-gray-600">{mockData.contact.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Mail className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <p className="text-gray-600">{mockData.contact.email}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <MapPin className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Office</p>
                    <p className="text-gray-600">{mockData.contact.address}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-blue-50 rounded-xl">
                <h4 className="font-bold text-blue-900 mb-2">Quick Response Guarantee</h4>
                <p className="text-blue-700 text-sm">
                  We typically respond within 2 hours during business hours. 
                  Your project will be assigned to a domain expert within 24 hours.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="text-green-500 mx-auto mb-6" size={64} />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Thank You!</h3>
                  <p className="text-gray-600 mb-4">
                    Your project has been submitted successfully. Our team will review your requirements 
                    and get back to you within 2 hours during business hours.
                  </p>
                  {submissionId && (
                    <div className="bg-blue-50 p-4 rounded-lg mb-4">
                      <p className="text-sm text-blue-800">
                        <strong>Submission ID:</strong> {submissionId}
                      </p>
                      <p className="text-sm text-blue-600 mt-1">
                        Please save this ID for your reference
                      </p>
                    </div>
                  )}
                  <p className="text-sm text-gray-500">
                    You will receive a confirmation email with project details and next steps.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Start Your Project</h3>
                  <p className="text-gray-600 mb-8">
                    Tell us about your AI-generated report and we'll provide expert verification starting at $499.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                          placeholder="Your full name"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                          placeholder="your.email@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Company Name *
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                          placeholder="Your company name"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Report Type *
                        </label>
                        <select
                          name="reportType"
                          value={formData.reportType}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                        >
                          <option value="">Select report type...</option>
                          {reportTypes.map((type, index) => (
                            <option key={index} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Pricing Tier *
                        </label>
                        <select
                          name="pricingTier"
                          value={formData.pricingTier}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                        >
                          <option value="">Select pricing tier...</option>
                          {pricingTiers.map((tier, index) => (
                            <option key={index} value={tier}>{tier}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Details
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                        placeholder="Describe your AI-generated report and specific verification requirements..."
                      />
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-blue-800">
                        <strong>What happens next:</strong> After submission, you'll receive a project 
                        confirmation email with upload instructions for your AI report and timeline details.
                      </p>
                    </div>

                    {submitError && (
                      <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400 flex items-start space-x-3">
                        <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
                        <div>
                          <p className="text-red-800 font-medium">Submission Error</p>
                          <p className="text-red-700 text-sm mt-1">{submitError}</p>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`w-full px-8 py-4 rounded-lg transition-colors duration-200 flex items-center justify-center group ${
                        isLoading 
                          ? 'bg-gray-400 cursor-not-allowed' 
                          : 'bg-blue-600 hover:bg-blue-700'
                      } text-white`}
                    >
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Project Request
                          <Send className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={20} />
                        </>
                      )}
                    </button>
                  </form>

                  {/* Direct Email Contact */}
                  <div className="mt-8 p-6 bg-gray-50 rounded-lg border-t-4 border-blue-600">
                    <div className="text-center">
                      <Mail className="text-blue-600 mx-auto mb-3" size={32} />
                      <h4 className="font-bold text-gray-900 mb-2">Prefer Email?</h4>
                      <p className="text-gray-600 mb-3">
                        You can directly share your report at our email:
                      </p>
                      <div className="bg-white p-4 rounded-lg border border-blue-200">
                        <a 
                          href="mailto:contact@innovlytix.com" 
                          className="text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 text-lg"
                        >
                          contact@innovlytix.com
                        </a>
                      </div>
                      <p className="text-sm text-gray-500 mt-3">
                        Include your contact details and project requirements
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;