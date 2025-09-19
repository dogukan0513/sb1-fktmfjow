import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-white">
      {/* Newsletter Signup */}
      <div className="border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Stay in Style</h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter for exclusive access to new collections, styling tips, and special offers.
            </p>
            <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button className="bg-amber-600 hover:bg-amber-700 px-6 py-3 rounded-full font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h4 className="text-xl font-bold mb-4">REVITAKOR</h4>
            <p className="text-slate-300 mb-4 leading-relaxed">
              Redefining fashion with contemporary elegance and timeless sophistication. 
              Discover your unique style journey with us.
            </p>
            <div className="flex space-x-4">
              <Facebook size={20} className="text-slate-400 hover:text-white cursor-pointer" />
              <Instagram size={20} className="text-slate-400 hover:text-white cursor-pointer" />
              <Twitter size={20} className="text-slate-400 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-semibold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sale</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Style Guide</a></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h5 className="font-semibold mb-4">Customer Care</h5>
            <ul className="space-y-2 text-slate-300">
              <li><button onClick={() => window.location.hash = 'contact-us'} className="hover:text-white transition-colors">Contact Us</button></li>
              <li><button onClick={() => window.location.hash = 'shipping-info'} className="hover:text-white transition-colors">Shipping Info</button></li>
              <li><button onClick={() => window.location.hash = 'returns-exchanges'} className="hover:text-white transition-colors">Returns & Exchanges</button></li>
              <li><button onClick={() => window.location.hash = 'faq'} className="hover:text-white transition-colors">FAQ</button></li>
              <li><button onClick={() => window.location.hash = 'track-order'} className="hover:text-white transition-colors">Track Your Order</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h5 className="font-semibold mb-4">Get in Touch</h5>
            <div className="space-y-3 text-slate-300">
              <div className="flex items-center">
                <Phone size={16} className="mr-3" />
                <span>1-800-REVITAKOR</span>
              </div>
              <div className="flex items-center">
                <Mail size={16} className="mr-3" />
                <span>hello@revitakor.com</span>
              </div>
              <div className="flex items-start">
                <MapPin size={16} className="mr-3 mt-0.5" />
                <span>123 Fashion Avenue<br />New York, NY 10001</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
            <p>&copy; 2024 Revitakor. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};