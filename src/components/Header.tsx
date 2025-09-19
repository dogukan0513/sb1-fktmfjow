import React, { useState } from 'react';
import { Search, ShoppingBag, User, Menu, X, Heart } from 'lucide-react';
import { SearchModal } from './SearchModal';
import { FavoritesModal } from './FavoritesModal';
import { UserAccountModal } from './UserAccountModal';
import { Product } from '../types';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
  favorites: Product[];
  onAddToFavorites: (product: Product) => void;
  onRemoveFromFavorites: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  isLoggedIn: boolean;
  onLogin: (email: string, password: string) => void;
  onRegister: (name: string, email: string, password: string) => void;
  onLogout: () => void;
  userInfo?: { name: string; email: string };
}

export const Header: React.FC<HeaderProps> = ({ 
  cartCount, 
  onCartClick, 
  currentPage, 
  onNavigate,
  favorites,
  onAddToFavorites,
  onRemoveFromFavorites,
  onAddToCart,
  onQuickView,
  isLoggedIn,
  onLogin,
  onRegister,
  onLogout,
  userInfo
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const categories = [
    { name: 'Women', subcategories: ['Dresses', 'Blazers', 'Sweaters', 'Accessories'] },
    { name: 'Men', subcategories: ['Shirts', 'Jackets', 'Jeans', 'Accessories'] },
    { name: 'Collections', subcategories: ['New Arrivals', 'Best Sellers', 'Sale', 'Accessories'] }
  ];

  const handleSubcategoryClick = (subcategory: string) => {
    const subcategoryRoutes: { [key: string]: string } = {
      'Dresses': 'dresses',
      'Blazers': 'blazers', 
      'Sweaters': 'sweaters',
      'Shirts': 'shirts',
      'Jackets': 'jackets',
      'Jeans': 'jeans',
      'Accessories': 'accessories',
      'New Arrivals': 'new-arrivals',
      'Best Sellers': 'best-sellers',
      'Sale': 'sale'
    };
    
    if (subcategoryRoutes[subcategory]) {
      onNavigate(subcategoryRoutes[subcategory]);
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-slate-800 text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 text-center">
          Free shipping on orders over $200 | 30-day returns
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <button 
              onClick={() => onNavigate('home')}
              className="text-2xl font-bold text-slate-800 hover:text-amber-600 transition-colors"
            >
              REVITAKOR
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {categories.map((category) => (
              <div key={category.name} className="relative group">
                <button 
                  onClick={() => onNavigate(category.name.toLowerCase())}
                  className={`font-medium transition-colors duration-200 ${
                    currentPage === category.name.toLowerCase()
                      ? 'text-amber-600'
                      : 'text-slate-700 hover:text-amber-600'
                  }`}
                >
                  {category.name}
                </button>
                <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <div className="py-2">
                    {category.subcategories.map((sub) => (
                      <button
                        key={sub}
                        onClick={() => handleSubcategoryClick(sub)}
                        className="block w-full text-left px-4 py-2 text-slate-600 hover:text-amber-600 hover:bg-slate-50"
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="text-slate-700 hover:text-amber-600 transition-colors"
            >
              <Search size={20} />
            </button>
            <button 
              onClick={() => setIsFavoritesOpen(true)}
              className="relative text-slate-700 hover:text-amber-600 transition-colors"
            >
              <Heart size={20} />
              {favorites.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsAccountOpen(true)}
              className="text-slate-700 hover:text-amber-600 transition-colors"
            >
              <User size={20} />
            </button>
            <button 
              onClick={onCartClick}
              className="relative text-slate-700 hover:text-amber-600 transition-colors"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-slate-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-2">
            {categories.map((category) => (
              <div key={category.name} className="py-2">
                <button 
                  onClick={() => {
                    onNavigate(category.name.toLowerCase());
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left font-medium py-2 ${
                    currentPage === category.name.toLowerCase()
                      ? 'text-amber-600'
                      : 'text-slate-800'
                  }`}
                >
                  {category.name}
                </button>
                <div className="pl-4">
                  {category.subcategories.map((sub) => (
                    <button
                      key={sub}
                      onClick={() => {
                        handleSubcategoryClick(sub);
                        setIsMenuOpen(false);
                      }}
                      className="block w-full text-left text-slate-600 py-1 text-sm"
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onProductSelect={onQuickView}
      />

      <FavoritesModal
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        onRemoveFromFavorites={onRemoveFromFavorites}
        onAddToCart={onAddToCart}
        onProductSelect={onQuickView}
      />

      <UserAccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        isLoggedIn={isLoggedIn}
        onLogin={onLogin}
        onRegister={onRegister}
        onLogout={onLogout}
        userInfo={userInfo}
      />
    </header>
  );
};