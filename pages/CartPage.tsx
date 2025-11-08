
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Page } from '../types';

interface CartPageProps {
  navigateTo: (page: Page) => void;
}

const CartItemRow: React.FC<{ item: any; updateQuantity: any; removeItem: any }> = ({ item, updateQuantity, removeItem }) => (
    <div className="flex items-center justify-between py-4 border-b">
        <div className="flex items-center gap-4">
            <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
            <div>
                <h4 className="font-semibold text-dark">{item.name}</h4>
                <p className="text-sm text-gray-500">₹{item.price}</p>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-md">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 text-gray-600 hover:bg-gray-100">-</button>
                <span className="px-3">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 text-gray-600 hover:bg-gray-100">+</button>
            </div>
            <p className="font-semibold w-20 text-right">₹{item.price * item.quantity}</p>
            <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.067-2.09 1.02-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg>
            </button>
        </div>
    </div>
);


const CartPage: React.FC<CartPageProps> = ({ navigateTo }) => {
  const { cartItems, updateQuantity, removeItem, getCartTotal, clearCart } = useCart();
  const [checkoutStep, setCheckoutStep] = useState(0); // 0: cart, 1: success

  const handleCheckout = () => {
    // In a real app, this would handle payment processing
    setCheckoutStep(1);
    clearCart();
  };
  
  if (checkoutStep === 1) {
    return (
       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <div className="bg-white p-12 rounded-lg shadow-xl max-w-md mx-auto">
                <div className="bg-green-100 p-4 rounded-full inline-block">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-secondary"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
                </div>
                <h2 className="text-3xl font-bold text-dark mt-6">Order Placed!</h2>
                <p className="text-gray-600 mt-2">Thank you for your order. Your delicious food is on its way!</p>
                <button
                    onClick={() => navigateTo('menu')}
                    className="mt-8 bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-amber-600 transition-colors"
                >
                    Order Again
                </button>
            </div>
        </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-4xl font-bold text-dark mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <button
          onClick={() => navigateTo('menu')}
          className="bg-primary text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-amber-600 transition-colors"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const deliveryFee = 40;
  const total = subtotal + deliveryFee;

  return (
    <div className="bg-gray-100 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-dark mb-8">Your Cart</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    {cartItems.map(item => (
                        <CartItemRow key={item.id} item={item} updateQuantity={updateQuantity} removeItem={removeItem} />
                    ))}
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md h-fit">
                    <h2 className="text-xl font-semibold border-b pb-4">Order Summary</h2>
                    <div className="space-y-4 py-4">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Delivery Fee</span>
                            <span>₹{deliveryFee.toFixed(2)}</span>
                        </div>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-4 border-t">
                        <span>Total</span>
                        <span>₹{total.toFixed(2)}</span>
                    </div>
                    <button
                        onClick={handleCheckout}
                        className="w-full mt-6 bg-secondary text-white py-3 rounded-lg font-semibold hover:bg-emerald-600 transition-colors"
                    >
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default CartPage;
