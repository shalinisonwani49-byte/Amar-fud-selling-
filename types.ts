
export interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}

export interface CartItem extends FoodItem {
  quantity: number;
}

export type Page = 'home' | 'menu' | 'cart' | 'about';

export interface CartContextType {
  cartItems: CartItem[];
  addItem: (item: FoodItem) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getItemCount: () => number;
}
