import React, { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';
import { products } from '../data/products';
import { Product } from '../types';

interface ShirtsPageProps {
  onAddToCart: (product: Product, size?: string, color?: string) => void;
  favorites: Product[];
  onAddToFavorites: (product: Product) => void;
  onRemoveFromFavorites: (productId: string) => void;
  onQuickView: (product: Product) => void;
}

export const ShirtsPage: React.FC<ShirtsPageProps> = ({ 
  onAddToCart, 
  favorites, 
  onAddToFavorites, 
  onRemoveFromFavorites, 
  onQuickView 
}) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState<string>('featured');

  const shirtProducts = products.filter(product => 
    product.category === 'Men' && product.subcategory === 'Shirts'
  );

  const sortedProducts = [...shirtProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.id.localeCompare(a.id);
      default:
        return 0;
    }
  });

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
    setIsProductModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative h-80 bg-gradient-to-r from-blue-600 to-indigo-500 flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1192609/pexels-photo-1192609.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Shirts Collection"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Shirts</h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Classic and contemporary shirts crafted for the modern gentleman
          </p>
        </div>
      </section>

      {/* Filter and Sort Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="font-medium text-slate-700">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
            <div className="text-sm text-slate-500">
              {sortedProducts.length} shirts
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {sortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  favorites={favorites}
                  onAddToFavorites={onAddToFavorites}
                  onRemoveFromFavorites={onRemoveFromFavorites}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-500 text-lg">No shirts found. Check back soon for new arrivals!</p>
            </div>
          )}
        </div>
      </section>

      {/* Fit Guide Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Perfect Fit Guide</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Find your ideal shirt fit and learn styling techniques for every occasion
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📏</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Size Guide</h3>
              <p className="text-slate-600">Measure chest, neck, and sleeve length for the perfect tailored fit</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👔</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Business Style</h3>
              <p className="text-slate-600">Pair with suits and ties for professional meetings and formal events</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👖</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Casual Wear</h3>
              <p className="text-slate-600">Style with chinos or jeans for relaxed weekend and social occasions</p>
            </div>
          </div>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={closeProductModal}
        onAddToCart={onAddToCart}
      />
    </div>
  );
};