import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              The Revitakor Story
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Founded in 2018, Revitakor emerged from a simple yet profound belief: 
                fashion should be a form of personal expression that empowers individuals 
                to showcase their authentic selves with confidence.
              </p>
              <p>
                Our journey began when our founder, inspired by the intersection of 
                contemporary design and timeless elegance, set out to create a brand 
                that bridges the gap between high fashion and everyday wear.
              </p>
              <p>
                Today, we continue to curate exceptional pieces from emerging and 
                established designers worldwide, each carefully selected for its 
                quality, craftsmanship, and ability to make our customers feel 
                extraordinary in their everyday lives.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-amber-600">50K+</div>
                <div className="text-sm text-slate-500">Happy Customers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-amber-600">1000+</div>
                <div className="text-sm text-slate-500">Unique Pieces</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-amber-600">25</div>
                <div className="text-sm text-slate-500">Countries Served</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="About Revitakor"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-full h-full bg-amber-100 rounded-lg -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};