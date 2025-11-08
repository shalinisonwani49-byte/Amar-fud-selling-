
import React from 'react';
import { FoodItem } from '../types';
import { useCart } from '../context/CartContext';

interface FoodCardProps {
  item: FoodItem;
}

const FoodCard: React.FC<FoodCardProps> = ({ item }) => {
  const { addItem } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 flex flex-col">
      <img className="w-full h-48 object-cover" src={item.imageUrl} alt={item.name} />
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-dark">{item.name}</h3>
        <p className="text-gray-600 text-sm mt-1 flex-grow">{item.description}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-primary">₹{item.price}</span>
          <button
            onClick={() => addItem(item)}
            className="bg-secondary text-white px-4 py-2 rounded-full hover:bg-emerald-600 transition-colors duration-300 flex items-center gap-2 text-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
