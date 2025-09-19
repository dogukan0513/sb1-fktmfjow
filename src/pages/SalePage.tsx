import React, { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';
import { products } from '../data/products';
import { Product } from '../types';

interface SalePageProps {
  onAddToCart: (product: Product, size?: string, color?: string) => void;
  favorites: Product[];
  onAddToFavorites: (product: Product) => void;
  onRemoveFromFavorites: (productId: string) => void;
  onQuickView: (product: Product) => void;
}

export const SalePage: React.FC<SalePageProps> = ({ 
  onAddToCart, 
  favorites, 
  onAddToFavorites, 
  onRemoveFromFavorites, 
  onQuickView 
}) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('discount');

  // Get sale items (products with original prices)
  const saleItems = products.filter(p => p.originalPrice);
  const categories = ['All', 'Women', 'Men'];
  
  const filteredProducts = selectedCategory === 'All' 
    ? saleItems 
    : saleItems.filter(p => p.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'discount':
        const discountA = a.originalPrice ? (1 - a.price / a.originalPrice) : 0;
        const discountB = b.originalPrice ? (1 - b.price / b.originalPrice) : 0;
        return discountB - discountA;
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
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
      <section className="relative h-80 bg-gradient-to-r from-red-600 to-pink-500 flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Sale Items"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Sale</h1>
          <p className="text-lg text-red-100 max-w-2xl mx-auto">
            Premium fashion at exceptional prices - limited time only
          </p>
          <div className="mt-6 inline-block bg-white text-red-600 px-6 py-2 rounded-full font-bold text-lg">
            Up to 50% Off
          </div>
        </div>
      </section>

      {/* Filter and Sort Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="font-medium text-slate-700">Filter by:</span>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-red-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-medium text-slate-700">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="discount">Highest Discount</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
            <div className="text-sm text-slate-500">
              {sortedProducts.length} sale items
            </div>
          </div>
        </div>
      </section>

      {/* Sale Banner */}
      <section className="py-6 bg-red-50 border-b">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-red-700 font-medium">
            🔥 Limited Time Sale - Free shipping on all sale items over $100
          </p>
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
              <p className="text-slate-500 text-lg">No sale items found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Sale Information Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Sale Terms & Benefits</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Everything you need to know about our current sale promotion
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-slate-600">Complimentary shipping on all sale orders over $100 worldwide</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">↩️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Returns</h3>
              <p className="text-slate-600">30-day return policy applies to all sale items with original tags</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Limited Time</h3>
              <p className="text-slate-600">Sale prices valid while supplies last - don't miss out on your favorites</p>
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