
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import CartPage from './pages/CartPage';
import AboutPage from './pages/AboutPage';
import { CartProvider } from './context/CartContext';
import { Page } from './types';
import MealSuggester from './components/MealSuggester';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const navigateTo = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage navigateTo={navigateTo} />;
      case 'menu':
        return <MenuPage />;
      case 'cart':
        return <CartPage navigateTo={navigateTo} />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage navigateTo={navigateTo} />;
    }
  };

  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
        <Header navigateTo={navigateTo} currentPage={currentPage} />
        <main className="flex-grow">
          {renderPage()}
        </main>
        <MealSuggester />
        <Footer navigateTo={navigateTo} />
      </div>
    </CartProvider>
  );
};

export default App;
