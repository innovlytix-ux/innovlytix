import React from 'react';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { mockData } from '../mock';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-blue-400 mb-4">Innovlytix</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Transforming AI-generated patent reports into reliable, actionable intelligence 
              with expert human verification. Trusted by 500+ clients worldwide.
            </p>
            <div className="flex items-center space-x-2">
              <div className="bg-green-500 w-3 h-3 rounded-full"></div>
              <span className="text-sm text-gray-400">Available 24/7 for urgent projects</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-blue-400">Our Services</h4>
            <ul className="space-y-3">
              {mockData.services.map((service, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection('services')}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200 text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-blue-400">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('home')}
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('process')}
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                >
                  Our Process
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-blue-400">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="text-blue-400 mt-1" size={16} />
                <div>
                  <p className="text-gray-300">{mockData.contact.phone}</p>
                  <p className="text-gray-500 text-sm">Mon-Fri 9AM-6PM IST</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Mail className="text-blue-400 mt-1" size={16} />
                <div>
                  <p className="text-gray-300">{mockData.contact.email}</p>
                  <p className="text-gray-500 text-sm">24/7 support</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="text-blue-400 mt-1" size={16} />
                <div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {mockData.contact.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Verify Your AI Reports?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join 500+ satisfied clients who trust Innovlytix for expert patent report verification. 
              Get started for just $500 per report.
            </p>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-flex items-center"
            >
              Start Your Project Today
              <ExternalLink className="ml-2" size={16} />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-6 mb-4 md:mb-0">
            <p className="text-gray-400 text-sm">
              © 2024 Innovlytix. All rights reserved.
            </p>
            <div className="flex items-center space-x-2">
              <div className="bg-green-500 w-2 h-2 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">10+ Years of Excellence</span>
            </div>
          </div>
          
          <div className="flex space-x-6 text-sm">
            <a href="#privacy" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#terms" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#security" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
              Data Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;