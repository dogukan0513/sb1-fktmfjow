import React from 'react';
import { Truck, Clock, Globe, Package, Shield } from 'lucide-react';

interface ShippingInfoPageProps {
  onNavigate: (page: string) => void;
}

export const ShippingInfoPage: React.FC<ShippingInfoPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Shipping Information</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Everything you need to know about our shipping options, delivery times, and policies.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Shipping Options */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Shipping Options</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Standard Shipping</h3>
              <p className="text-slate-600 mb-4">5-7 business days</p>
              <p className="text-2xl font-bold text-green-600 mb-2">FREE</p>
              <p className="text-sm text-slate-500">On orders over $75</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Express Shipping</h3>
              <p className="text-slate-600 mb-4">2-3 business days</p>
              <p className="text-2xl font-bold text-amber-600 mb-2">$12.99</p>
              <p className="text-sm text-slate-500">Available nationwide</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Overnight Shipping</h3>
              <p className="text-slate-600 mb-4">Next business day</p>
              <p className="text-2xl font-bold text-red-600 mb-2">$24.99</p>
              <p className="text-sm text-slate-500">Order by 2 PM EST</p>
            </div>
          </div>
        </section>

        {/* International Shipping */}
        <section className="mb-16">
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <div className="flex items-center mb-6">
              <Globe className="text-blue-600 mr-4" size={32} />
              <h2 className="text-3xl font-bold text-slate-800">International Shipping</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Available Countries</h3>
                <p className="text-slate-600 mb-4">We ship to over 50 countries worldwide, including:</p>
                <div className="grid grid-cols-2 gap-2 text-sm text-slate-600">
                  <div>• Canada</div>
                  <div>• United Kingdom</div>
                  <div>• Australia</div>
                  <div>• Germany</div>
                  <div>• France</div>
                  <div>• Japan</div>
                  <div>• South Korea</div>
                  <div>• And many more...</div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-4">International Rates & Times</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Standard International</span>
                    <span className="font-semibold">$19.99 (7-14 days)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Express International</span>
                    <span className="font-semibold">$39.99 (3-7 days)</span>
                  </div>
                  <div className="text-sm text-slate-500 mt-4">
                    * Customs duties and taxes may apply and are the responsibility of the recipient.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Processing & Delivery */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Processing & Delivery</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Package className="text-amber-600 mr-3" size={24} />
                Order Processing
              </h3>
              <ul className="space-y-2 text-slate-600">
                <li>• Orders placed before 2 PM EST ship the same day</li>
                <li>• Orders placed after 2 PM EST ship the next business day</li>
                <li>• Processing time: 1-2 business days</li>
                <li>• Custom or personalized items may take 3-5 business days</li>
                <li>• You'll receive a tracking number once your order ships</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Shield className="text-green-600 mr-3" size={24} />
                Delivery Protection
              </h3>
              <ul className="space-y-2 text-slate-600">
                <li>• All packages are insured against loss or damage</li>
                <li>• Signature required for orders over $200</li>
                <li>• Safe delivery guarantee</li>
                <li>• Package tracking available 24/7</li>
                <li>• Delivery notifications via email and SMS</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="text-center">
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Need Help with Shipping?</h2>
            <p className="text-slate-600 mb-6">
              Our customer service team is here to help with any shipping questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => onNavigate('contact-us')}
                className="bg-amber-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors"
              >
                Contact Support
              </button>
              <button 
                onClick={() => onNavigate('track-order')}
                className="bg-slate-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-700 transition-colors"
              >
                Track Your Order
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};