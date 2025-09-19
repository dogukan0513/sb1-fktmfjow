import React from 'react';
import { Heart, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  favorites: Product[];
  onAddToFavorites: (product: Product) => void;
  onRemoveFromFavorites: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToCart, 
  onQuickView,
  favorites,
  onAddToFavorites,
  onRemoveFromFavorites
}) => {
  const discountPercentage = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const isFavorite = favorites.some(fav => fav.id === product.id);

  const handleFavoriteClick = () => {
    if (isFavorite) {
      onRemoveFromFavorites(product.id);
    } else {
      onAddToFavorites(product);
    }
  };

  return (
    <div className="group relative bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Sale Badge */}
      {discountPercentage > 0 && (
        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
          -{discountPercentage}%
        </div>
      )}

      {/* Wishlist Button */}
      <button 
        onClick={handleFavoriteClick}
        className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white z-10"
      >
        <Heart 
          size={16} 
          className={isFavorite 
            ? "text-red-500 fill-current" 
            : "text-slate-600 hover:text-red-500"
          } 
        />
      </button>

      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <div className="flex space-x-2">
            <button
              onClick={() => onQuickView(product)}
              className="bg-white text-slate-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-100 transition-colors"
            >
              Quick View
            </button>
            <button
              onClick={() => onAddToCart(product)}
              className="bg-amber-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-amber-700 transition-colors"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="mb-1">
          <span className="text-xs text-slate-500 uppercase tracking-wide">
            {product.category} • {product.subcategory}
          </span>
        </div>
        
        <h3 className="font-semibold text-slate-800 mb-2 group-hover:text-amber-600 transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.floor(product.rating) 
                  ? 'text-amber-400 fill-current' 
                  : 'text-gray-300'
                }
              />
            ))}
          </div>
          <span className="text-xs text-slate-500 ml-1">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2">
          <span className="text-lg font-bold text-slate-800">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-slate-500 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        {/* Stock Status */}
        {!product.inStock && (
          <div className="mt-2">
            <span className="text-xs text-red-500 font-medium">Out of Stock</span>
          </div>
        )}
      </div>
    </div>
  );
};