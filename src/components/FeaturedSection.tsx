import React from 'react';

export const FeaturedSection: React.FC = () => {
  const features = [
    {
      title: "Premium Materials",
      description: "Carefully selected fabrics and materials from renowned suppliers worldwide",
      image: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Artisan Craftsmanship",
      description: "Every piece is meticulously crafted by skilled artisans with attention to detail",
      image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Timeless Design",
      description: "Contemporary styles that transcend seasons and trends for lasting elegance",
      image: "https://images.pexels.com/photos/1337477/pexels-photo-1337477.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Why Choose Revitakor
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We believe in creating fashion that speaks to your individuality while maintaining 
            the highest standards of quality and sustainability.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};