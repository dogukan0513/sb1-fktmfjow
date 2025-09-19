import React, { useState } from 'react';
import { RotateCcw, Package, CreditCard, Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface ReturnsExchangesPageProps {
  onNavigate: (page: string) => void;
}

export const ReturnsExchangesPage: React.FC<ReturnsExchangesPageProps> = ({ onNavigate }) => {
  const [selectedTab, setSelectedTab] = useState('returns');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Returns & Exchanges</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            We want you to love your purchase. If you're not completely satisfied, we're here to help.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-lg p-1 shadow-sm">
            <button
              onClick={() => setSelectedTab('returns')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                selectedTab === 'returns'
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              Returns
            </button>
            <button
              onClick={() => setSelectedTab('exchanges')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                selectedTab === 'exchanges'
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              Exchanges
            </button>
          </div>
        </div>

        {/* Returns Tab */}
        {selectedTab === 'returns' && (
          <div>
            {/* Return Policy Overview */}
            <section className="mb-16">
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="text-center mb-8">
                  <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <RotateCcw className="text-green-600" size={40} />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-800 mb-4">30-Day Return Policy</h2>
                  <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    We offer a hassle-free 30-day return policy for all items in original condition.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Package className="text-blue-600" size={24} />
                    </div>
                    <h3 className="font-semibold mb-2">Original Condition</h3>
                    <p className="text-sm text-slate-600">Items must be unworn, unwashed, and have all original tags attached</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Clock className="text-purple-600" size={24} />
                    </div>
                    <h3 className="font-semibold mb-2">30 Days</h3>
                    <p className="text-sm text-slate-600">Returns must be initiated within 30 days of delivery</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CreditCard className="text-green-600" size={24} />
                    </div>
                    <h3 className="font-semibold mb-2">Full Refund</h3>
                    <p className="text-sm text-slate-600">Receive a full refund to your original payment method</p>
                  </div>
                </div>
              </div>
            </section>

            {/* How to Return */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">How to Return Items</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-semibold mb-4">Step-by-Step Process</h3>
                  <ol className="space-y-3">
                    <li className="flex items-start">
                      <span className="bg-amber-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">1</span>
                      <div>
                        <strong>Initiate Return</strong>
                        <p className="text-sm text-slate-600">Contact our customer service or use our online return portal</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-amber-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">2</span>
                      <div>
                        <strong>Receive Return Label</strong>
                        <p className="text-sm text-slate-600">We'll email you a prepaid return shipping label</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-amber-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">3</span>
                      <div>
                        <strong>Package Items</strong>
                        <p className="text-sm text-slate-600">Pack items securely in original packaging if possible</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-amber-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">4</span>
                      <div>
                        <strong>Ship & Track</strong>
                        <p className="text-sm text-slate-600">Drop off at any authorized shipping location and track your return</p>
                      </div>
                    </li>
                  </ol>
                </div>

                <div className="bg-slate-100 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4">Return Requirements</h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <CheckCircle className="text-green-600 mr-3 mt-0.5" size={20} />
                      <div>
                        <strong className="text-green-700">Eligible Items</strong>
                        <ul className="text-sm text-slate-600 mt-1 space-y-1">
                          <li>• Clothing with original tags</li>
                          <li>• Unworn shoes in original box</li>
                          <li>• Accessories in original packaging</li>
                          <li>• Items purchased within 30 days</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <AlertCircle className="text-red-600 mr-3 mt-0.5" size={20} />
                      <div>
                        <strong className="text-red-700">Non-Returnable Items</strong>
                        <ul className="text-sm text-slate-600 mt-1 space-y-1">
                          <li>• Intimate apparel and swimwear</li>
                          <li>• Personalized or custom items</li>
                          <li>• Items damaged by customer</li>
                          <li>• Final sale items</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Exchanges Tab */}
        {selectedTab === 'exchanges' && (
          <div>
            {/* Exchange Policy */}
            <section className="mb-16">
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="text-center mb-8">
                  <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package className="text-blue-600" size={40} />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-800 mb-4">Easy Exchanges</h2>
                  <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    Need a different size or color? We make exchanges simple and convenient.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Exchange Options</h3>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <CheckCircle className="text-green-600 mr-3" size={20} />
                        <span>Size exchanges (same item, different size)</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="text-green-600 mr-3" size={20} />
                        <span>Color exchanges (same item, different color)</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="text-green-600 mr-3" size={20} />
                        <span>Style exchanges (different item, same price range)</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="text-green-600 mr-3" size={20} />
                        <span>Free exchange shipping both ways</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Exchange Timeline</h3>
                    <div className="space-y-3 text-slate-600">
                      <div className="flex justify-between">
                        <span>Initiate exchange:</span>
                        <span className="font-semibold">Within 30 days</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Processing time:</span>
                        <span className="font-semibold">1-2 business days</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shipping time:</span>
                        <span className="font-semibold">3-5 business days</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total exchange time:</span>
                        <span className="font-semibold">5-10 business days</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Exchange Process */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Exchange Process</h2>
              
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-amber-600 font-bold text-xl">1</span>
                    </div>
                    <h3 className="font-semibold mb-2">Request Exchange</h3>
                    <p className="text-sm text-slate-600">Contact us with your order number and exchange preference</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-amber-600 font-bold text-xl">2</span>
                    </div>
                    <h3 className="font-semibold mb-2">Ship Original</h3>
                    <p className="text-sm text-slate-600">Send back the original item using our prepaid label</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-amber-600 font-bold text-xl">3</span>
                    </div>
                    <h3 className="font-semibold mb-2">We Process</h3>
                    <p className="text-sm text-slate-600">We receive your item and prepare your exchange</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-amber-600 font-bold text-xl">4</span>
                    </div>
                    <h3 className="font-semibold mb-2">Receive New Item</h3>
                    <p className="text-sm text-slate-600">Your exchange item ships out the same day we receive your return</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Contact Section */}
        <section className="text-center">
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Need Help with Returns or Exchanges?</h2>
            <p className="text-slate-600 mb-6">
              Our customer service team is ready to assist you with any questions about returns or exchanges.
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
                Track Your Return
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};