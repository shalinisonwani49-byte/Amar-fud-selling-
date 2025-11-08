
import React from 'react';
import { useCart } from '../context/CartContext';
import { Page } from '../types';

interface HeaderProps {
  navigateTo: (page: Page) => void;
  currentPage: Page;
}

const CartIcon: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  const { getItemCount } = useCart();
  const itemCount = getItemCount();

  return (
    <button onClick={onClick} className="relative text-gray-600 hover:text-primary transition-colors duration-300">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c.51 0 .962-.328 1.093-.828l2.978-7.25a1.063 1.063 0 0 0-.028-1.05A1.063 1.063 0 0 0 20.25 5.25H5.109M15 11.25a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H15.75a.75.75 0 0 1-.75-.75Zm-3.75 0a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H12a.75.75 0 0 1-.75-.75Z" />
      </svg>
      {itemCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {itemCount}
        </span>
      )}
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ navigateTo, currentPage }) => {
  const NavLink: React.FC<{ page: Page; children: React.ReactNode }> = ({ page, children }) => {
    const isActive = currentPage === page;
    return (
      <button
        onClick={() => navigateTo(page)}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
          isActive ? 'bg-primary text-white shadow-md' : 'text-gray-700 hover:bg-amber-100 hover:text-primary'
        }`}
      >
        {children}
      </button>
    );
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button onClick={() => navigateTo('home')} className="flex-shrink-0 flex items-center gap-2">
              <span className="text-2xl font-bold text-primary">🍔</span>
              <span className="text-xl font-bold text-dark">Zaroor Foods</span>
            </button>
          </div>
          <nav className="hidden md:flex items-center space-x-4">
            <NavLink page="home">Home</NavLink>
            <NavLink page="menu">Menu</NavLink>
            <NavLink page="about">About</NavLink>
          </nav>
          <div className="flex items-center space-x-4">
             <CartIcon onClick={() => navigateTo('cart')} />
            <button onClick={() => navigateTo('menu')} className="hidden md:inline-block bg-primary text-white px-4 py-2 rounded-full hover:bg-amber-600 transition-colors duration-300 shadow-sm">
              Order Now
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
