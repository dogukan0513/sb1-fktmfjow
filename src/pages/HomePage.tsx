import React, { useState } from 'react';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { FeaturedSection } from '../components/FeaturedSection';
import { ReviewsSection } from '../components/ReviewsSection';
import { AboutSection } from '../components/AboutSection';
import { ProductModal } from '../components/ProductModal';
import { products } from '../data/products';
import { Product } from '../types';

interface HomePageProps {
  onAddToCart: (product: Product, size?: string, color?: string) => void;
  favorites: Product[];
  onAddToFavorites: (product: Product) => void;
  onRemoveFromFavorites: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ 
  onAddToCart, 
  favorites, 
  onAddToFavorites, 
  onRemoveFromFavorites, 
  onQuickView,
  onNavigate
}) => {

  return (
    <main>
      <Hero onNavigate={onNavigate} />
      
      {/* Featured Products */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Featured Collection
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Discover our carefully curated selection of premium fashion pieces 
              designed to elevate your style.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                favorites={favorites}
                onAddToFavorites={onAddToFavorites}
                onRemoveFromFavorites={onRemoveFromFavorites}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => onNavigate('collections')}
              className="bg-slate-800 text-white px-8 py-3 rounded-full font-medium hover:bg-slate-900 transition-colors"
            >
              View All Products
            </button>
          </div>
        </div>
      </section>

      <FeaturedSection />
      <ReviewsSection />
      <AboutSection />
    </main>
  );
};