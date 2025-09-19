import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Cart } from './components/Cart';
import { ProductModal } from './components/ProductModal';
import { HomePage } from './pages/HomePage';
import { WomenPage } from './pages/WomenPage';
import { MenPage } from './pages/MenPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { DressesPage } from './pages/DressesPage';
import { BlazersPage } from './pages/BlazersPage';
import { SweatersPage } from './pages/SweatersPage';
import { ShirtsPage } from './pages/ShirtsPage';
import { JacketsPage } from './pages/JacketsPage';
import { JeansPage } from './pages/JeansPage';
import { AccessoriesPage } from './pages/AccessoriesPage';
import { NewArrivalsPage } from './pages/NewArrivalsPage';
import { BestSellersPage } from './pages/BestSellersPage';
import { SalePage } from './pages/SalePage';
import { ContactUsPage } from './pages/ContactUsPage';
import { ShippingInfoPage } from './pages/ShippingInfoPage';
import { ReturnsExchangesPage } from './pages/ReturnsExchangesPage';
import { FAQPage } from './pages/FAQPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { Product, CartItem } from './types';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState<{ name: string; email: string } | undefined>();

  const addToCart = (product: Product, size?: string, color?: string) => {
    const selectedSize = size || product.sizes[0];
    const selectedColor = color || product.colors[0];
    
    const existingItemIndex = cartItems.findIndex(
      item => 
        item.product.id === product.id && 
        item.selectedSize === selectedSize && 
        item.selectedColor === selectedColor
    );

    if (existingItemIndex > -1) {
      const updatedItems = [...cartItems];
      updatedItems[existingItemIndex].quantity += 1;
      setCartItems(updatedItems);
    } else {
      setCartItems([
        ...cartItems,
        {
          product,
          quantity: 1,
          selectedSize,
          selectedColor
        }
      ]);
    }
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) {
      removeFromCart(productId);
      return;
    }
    
    setCartItems(items =>
      items.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCartItems(items => items.filter(item => item.product.id !== productId));
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const addToFavorites = (product: Product) => {
    if (!favorites.some(fav => fav.id === product.id)) {
      setFavorites([...favorites, product]);
    }
  };

  const removeFromFavorites = (productId: string) => {
    setFavorites(favorites.filter(fav => fav.id !== productId));
  };

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
    setIsProductModalOpen(false);
  };

  const handleLogin = (email: string, password: string) => {
    // Simulate login - in real app, this would call an API
    setIsLoggedIn(true);
    setUserInfo({
      name: email.split('@')[0], // Simple name extraction
      email: email
    });
  };

  const handleRegister = (name: string, email: string, password: string) => {
    // Simulate registration - in real app, this would call an API
    setIsLoggedIn(true);
    setUserInfo({
      name: name,
      email: email
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserInfo(undefined);
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'women':
        return <WomenPage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'men':
        return <MenPage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'collections':
        return <CollectionsPage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'dresses':
        return <DressesPage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'blazers':
        return <BlazersPage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'sweaters':
        return <SweatersPage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'shirts':
        return <ShirtsPage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'jackets':
        return <JacketsPage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'jeans':
        return <JeansPage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'accessories':
        return <AccessoriesPage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'new-arrivals':
        return <NewArrivalsPage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'best-sellers':
        return <BestSellersPage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'sale':
        return <SalePage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} />;
      case 'contact-us':
        return <ContactUsPage onNavigate={handleNavigate} />;
      case 'shipping-info':
        return <ShippingInfoPage onNavigate={handleNavigate} />;
      case 'returns-exchanges':
        return <ReturnsExchangesPage onNavigate={handleNavigate} />;
      case 'faq':
        return <FAQPage onNavigate={handleNavigate} />;
      case 'track-order':
        return <TrackOrderPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onAddToCart={addToCart} favorites={favorites} onAddToFavorites={addToFavorites} onRemoveFromFavorites={removeFromFavorites} onQuickView={openProductModal} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Header 
        cartCount={totalCartItems}
        onCartClick={() => setIsCartOpen(true)}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        favorites={favorites}
        onAddToFavorites={addToFavorites}
        onRemoveFromFavorites={removeFromFavorites}
        onAddToCart={addToCart}
        onQuickView={openProductModal}
        isLoggedIn={isLoggedIn}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onLogout={handleLogout}
        userInfo={userInfo}
      />
      
      {renderCurrentPage()}
      
      <Footer />

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={closeProductModal}
        onAddToCart={addToCart}
      />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
      />
    </div>
  );
}

export default App;