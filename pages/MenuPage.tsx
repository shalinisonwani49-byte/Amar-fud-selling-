import React, { useState, useMemo } from 'react';
import { MENU_ITEMS } from '../constants';
import FoodCard from '../components/FoodCard';
import { FoodItem } from '../types';

const MenuPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => ['All', ...new Set(MENU_ITEMS.map(item => item.category))], []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter(item => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleDownloadMenu = () => {
    const headers = ['Name', 'Description', 'Price', 'Category'];
    const csvRows = [headers.join(',')];

    MENU_ITEMS.forEach(item => {
      // Handle commas and quotes within the description for proper CSV formatting
      const escapedDescription = `"${item.description.replace(/"/g, '""')}"`;
      const row = [item.name, escapedDescription, item.price, item.category].join(',');
      csvRows.push(row);
    });

    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    
    // Create a link and trigger the download
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'zaroor-foods-menu.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-dark mb-4">Our Menu</h1>
        <p className="text-gray-600">Explore our wide variety of dishes, crafted with love and the finest ingredients.</p>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-amber-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <button
          onClick={handleDownloadMenu}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-secondary text-white hover:bg-emerald-600 transition-colors duration-300 shadow-md whitespace-nowrap"
          aria-label="Download Menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
          </svg>
          <span>Download Menu</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredItems.map((item: FoodItem) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default MenuPage;
