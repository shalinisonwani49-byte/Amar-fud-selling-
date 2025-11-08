
import React from 'react';
import { MENU_ITEMS } from '../constants';
import FoodCard from '../components/FoodCard';
import { Page } from '../types';

interface HomePageProps {
  navigateTo: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigateTo }) => {
  const popularDishes = MENU_ITEMS.slice(0, 4);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="bg-amber-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-dark tracking-tight">
            Fresh & Delicious Food <br />
            <span className="text-primary">Delivered Fast</span> 🍔
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
            Craving something delicious? We've got you covered with a wide range of mouth-watering dishes made from the freshest ingredients.
          </p>
          <button
            onClick={() => navigateTo('menu')}
            className="mt-8 bg-primary text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-amber-600 transition-transform transform hover:scale-105 duration-300 shadow-lg"
          >
            Order Now
          </button>
        </div>
      </section>

      {/* Popular Dishes Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-dark">Popular Dishes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
          {popularDishes.map(item => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-center text-dark">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-emerald-100 p-4 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-secondary"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.004 9.004 0 0 1 12 21" /></svg>
              </div>
              <h3 className="text-xl font-semibold mt-4 text-dark">Fresh Ingredients</h3>
              <p className="mt-2 text-gray-600">We source the best local ingredients to ensure quality and taste.</p>
            </div>
            <div className="flex flex-col items-center">
               <div className="bg-red-100 p-4 rounded-full">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-red-500"><path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75 16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0 0 20.25 18V5.75A2.25 2.25 0 0 0 18 3.5H6A2.25 2.25 0 0 0 3.75 5.75v12.25A2.25 2.25 0 0 0 6 20.25Z" /></svg>
               </div>
              <h3 className="text-xl font-semibold mt-4 text-dark">Hygienic Preparation</h3>
              <p className="mt-2 text-gray-600">Our kitchens follow the highest standards of cleanliness and safety.</p>
            </div>
            <div className="flex flex-col items-center">
               <div className="bg-blue-100 p-4 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-blue-500"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125V14.25m-17.25 4.5v-1.875a3.375 3.375 0 0 1 3.375-3.375h9.75a3.375 3.375 0 0 1 3.375 3.375v1.875M10.5 6h3m-3 0h-3m3 0-3 3m0 0 3 3m-3-3h3m6-6h3m-3 0h-3m3 0-3 3m0 0 3 3m-3-3h3" /></svg>
               </div>
              <h3 className="text-xl font-semibold mt-4 text-dark">Fast Delivery</h3>
              <p className="mt-2 text-gray-600">Get your favorite food delivered to your doorstep, hot and fast.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
