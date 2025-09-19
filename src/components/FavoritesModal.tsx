import React from 'react';
import { X, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Product[];
  onRemoveFromFavorites: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onProductSelect: (product: Product) => void;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({ 
  isOpen, 
  onClose, 
  favorites,
  onRemoveFromFavorites,
  onAddToCart,
  onProductSelect
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">My Favorites ({favorites.length})</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={24} />
          </button>
        </div>

        {/* Favorites Content */}
        <div className="max-h-[calc(90vh-80px)] overflow-y-auto p-4">
          {favorites.length === 0 ? (
            <div className="text-center py-12">
              <Heart size={64} className="mx-auto mb-4 text-slate-300" />
              <h3 className="text-xl font-semibold text-slate-600 mb-2">No favorites yet</h3>
              <p className="text-slate-500 mb-6">
                Start adding products to your favorites to see them here
              </p>
              <button
                onClick={onClose}
                className="bg-amber-600 text-white px-6 py-3 rounded-full font-medium hover:bg-amber-700 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((product) => (
                <div key={product.id} className="bg-white border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover cursor-pointer"
                      onClick={() => onProductSelect(product)}
                    />
                    <button
                      onClick={() => onRemoveFromFavorites(product.id)}
                      className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                    >
                      <Heart size={16} className="text-red-500 fill-current" />
                    </button>
                  </div>
                  <div className="p-4">
                    <div className="mb-1">
                      <span className="text-xs text-slate-500 uppercase tracking-wide">
                        {product.category} • {product.subcategory}
                      </span>
                    </div>
                    <h3 
                      className="font-semibold text-slate-800 mb-2 cursor-pointer hover:text-amber-600 transition-colors"
                      onClick={() => onProductSelect(product)}
                    >
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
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
                      <button
                        onClick={() => onAddToCart(product)}
                        className="bg-amber-600 text-white p-2 rounded-full hover:bg-amber-700 transition-colors"
                      >
                        <ShoppingBag size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};