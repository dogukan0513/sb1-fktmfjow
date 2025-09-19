import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, HelpCircle } from 'lucide-react';

interface FAQPageProps {
  onNavigate: (page: string) => void;
}

interface FAQItem {
  id: number;
  category: string;
  question: string;
  answer: string;
}

export const FAQPage: React.FC<FAQPageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqData: FAQItem[] = [
    // Ordering & Payment
    {
      id: 1,
      category: 'Ordering & Payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, Google Pay, and Shop Pay. All payments are processed securely through encrypted connections.'
    },
    {
      id: 2,
      category: 'Ordering & Payment',
      question: 'Can I modify or cancel my order after placing it?',
      answer: 'You can modify or cancel your order within 1 hour of placing it by contacting our customer service team. After this window, orders enter our fulfillment process and cannot be changed.'
    },
    {
      id: 3,
      category: 'Ordering & Payment',
      question: 'Do you offer payment plans or financing?',
      answer: 'Yes! We partner with Klarna and Afterpay to offer flexible payment options. You can split your purchase into 4 interest-free payments or choose longer-term financing options at checkout.'
    },
    
    // Shipping & Delivery
    {
      id: 4,
      category: 'Shipping & Delivery',
      question: 'How long does shipping take?',
      answer: 'Standard shipping takes 5-7 business days and is free on orders over $75. Express shipping (2-3 days) is $12.99, and overnight shipping is $24.99. International shipping takes 7-14 days for standard and 3-7 days for express.'
    },
    {
      id: 5,
      category: 'Shipping & Delivery',
      question: 'Do you ship internationally?',
      answer: 'Yes, we ship to over 50 countries worldwide. International shipping rates start at $19.99 for standard delivery. Please note that customs duties and taxes may apply and are the responsibility of the recipient.'
    },
    {
      id: 6,
      category: 'Shipping & Delivery',
      question: 'How can I track my order?',
      answer: 'Once your order ships, you\'ll receive a tracking number via email and SMS. You can track your package on our website or directly with the shipping carrier. Orders typically ship within 1-2 business days.'
    },
    
    // Returns & Exchanges
    {
      id: 7,
      category: 'Returns & Exchanges',
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for all items in original condition with tags attached. Returns are free for US customers, and we provide prepaid return labels. Refunds are processed within 5-7 business days of receiving your return.'
    },
    {
      id: 8,
      category: 'Returns & Exchanges',
      question: 'How do I exchange an item for a different size?',
      answer: 'Exchanges are easy! Contact our customer service team or use our online exchange portal. We\'ll send you a prepaid return label, and once we receive your item, we\'ll ship the new size immediately. Exchanges are free both ways.'
    },
    {
      id: 9,
      category: 'Returns & Exchanges',
      question: 'Can I return sale items?',
      answer: 'Yes, sale items can be returned within 30 days as long as they\'re in original condition with tags attached. The same return policy applies to sale items as regular-priced merchandise.'
    },
    
    // Sizing & Fit
    {
      id: 10,
      category: 'Sizing & Fit',
      question: 'How do I find my correct size?',
      answer: 'Each product page includes a detailed size chart with measurements. We recommend measuring yourself and comparing to our size guide. If you\'re between sizes, we generally recommend sizing up. Our customer service team can also provide personalized sizing advice.'
    },
    {
      id: 11,
      category: 'Sizing & Fit',
      question: 'Do your clothes run true to size?',
      answer: 'Our sizing is designed to be consistent with standard US sizing, but fit can vary by style and brand. We provide detailed measurements and fit notes on each product page. Customer reviews often include helpful sizing feedback as well.'
    },
    
    // Product Care
    {
      id: 12,
      category: 'Product Care',
      question: 'How should I care for my garments?',
      answer: 'Care instructions are provided on the product page and garment labels. Generally, we recommend washing in cold water, using gentle detergents, and air drying when possible. Delicate items may require dry cleaning or hand washing.'
    },
    {
      id: 13,
      category: 'Product Care',
      question: 'Are your products sustainable?',
      answer: 'We\'re committed to sustainability and work with suppliers who share our values. Many of our products are made from organic, recycled, or sustainably-sourced materials. Look for our sustainability badges on product pages for more information.'
    },
    
    // Account & Membership
    {
      id: 14,
      category: 'Account & Membership',
      question: 'Do I need to create an account to shop?',
      answer: 'You can shop as a guest, but creating an account offers benefits like order tracking, faster checkout, wishlist functionality, and exclusive member offers. Account creation is free and takes just a minute.'
    },
    {
      id: 15,
      category: 'Account & Membership',
      question: 'How do I reset my password?',
      answer: 'Click "Forgot Password" on the login page and enter your email address. We\'ll send you a secure link to reset your password. If you don\'t receive the email within a few minutes, check your spam folder or contact customer service.'
    }
  ];

  const categories = ['All', ...Array.from(new Set(faqData.map(item => item.category)))];

  const filteredFAQs = faqData.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Find answers to common questions about shopping, shipping, returns, and more.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Search and Filter */}
        <div className="mb-12">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search frequently asked questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-lg"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-amber-600 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map(item => (
              <div key={item.id} className="bg-white rounded-lg shadow-sm border border-slate-200">
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                  <div>
                    <span className="text-xs text-amber-600 font-medium uppercase tracking-wide">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-semibold text-slate-800 mt-1">
                      {item.question}
                    </h3>
                  </div>
                  {openItems.includes(item.id) ? (
                    <ChevronUp className="text-slate-400 flex-shrink-0 ml-4" size={20} />
                  ) : (
                    <ChevronDown className="text-slate-400 flex-shrink-0 ml-4" size={20} />
                  )}
                </button>
                
                {openItems.includes(item.id) && (
                  <div className="px-6 pb-4">
                    <div className="border-t border-slate-200 pt-4">
                      <p className="text-slate-600 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <HelpCircle className="mx-auto mb-4 text-slate-300" size={64} />
              <h3 className="text-xl font-semibold text-slate-600 mb-2">No results found</h3>
              <p className="text-slate-500">
                Try adjusting your search terms or browse different categories.
              </p>
            </div>
          )}
        </div>

        {/* Still Need Help Section */}
        <section className="mt-16">
          <div className="bg-white p-8 rounded-lg shadow-sm text-center">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Still Need Help?</h2>
            <p className="text-slate-600 mb-6">
              Can't find the answer you're looking for? Our customer service team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => onNavigate('contact-us')}
                className="bg-amber-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors"
              >
                Contact Support
              </button>
              <button 
                onClick={() => onNavigate('shipping-info')}
                className="bg-slate-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-700 transition-colors"
              >
                Shipping Info
              </button>
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="mt-12">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="text-blue-600" size={24} />
              </div>
              <h3 className="font-semibold mb-2">Size Guide</h3>
              <p className="text-sm text-slate-600 mb-4">Find your perfect fit with our detailed sizing charts</p>
              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                View Size Guide →
              </button>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="text-green-600" size={24} />
              </div>
              <h3 className="font-semibold mb-2">Care Instructions</h3>
              <p className="text-sm text-slate-600 mb-4">Learn how to properly care for your garments</p>
              <button className="text-green-600 hover:text-green-700 font-medium text-sm">
                Care Guide →
              </button>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="text-purple-600" size={24} />
              </div>
              <h3 className="font-semibold mb-2">Order Tracking</h3>
              <p className="text-sm text-slate-600 mb-4">Track your order status and delivery progress</p>
              <button 
                onClick={() => onNavigate('track-order')}
                className="text-purple-600 hover:text-purple-700 font-medium text-sm"
              >
                Track Order →
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};