import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../(data)/products';

export interface CartItem extends Product {
  cartId: string; // Unique ID for cart item (product.id + size + color + customization)
  selectedSize?: string;
  selectedColor?: string;
  customization?: {
    type: string;
    text?: string;
    price: number;
  };
  quantity: number;
}

export interface UserPreferences {
  preferredSize?: string;
}

interface CartState {
  items: CartItem[];
  wishlist: string[]; // Store Product IDs
  isOpen: boolean;
  userPreferences: UserPreferences;
  
  // Actions
  toggleCart: () => void;
  addItem: (item: Omit<CartItem, 'cartId'>) => void;
  removeItem: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Wishlist
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // User Prefs
  setUserId: (size: string) => void; // Mock function for "Size Reminder"
  
  // Getters
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      wishlist: [],
      isOpen: false,
      userPreferences: { preferredSize: 'L' }, // Default/Mocked

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      addItem: (newItem) =>
        set((state) => {
          // Create a unique ID based on options
          const cartId = `${newItem.id}-${newItem.selectedSize || 'nosize'}-${newItem.selectedColor || 'nocolor'}-${newItem.customization?.text || 'no-custom'}`;
          
          const existingItem = state.items.find((item) => item.cartId === cartId);

          // Update user preference if size is selected
          if (newItem.selectedSize) {
             // In a real app, logic would be more complex
          }

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.cartId === cartId
                  ? { ...item, quantity: item.quantity + newItem.quantity }
                  : item
              ),
              userPreferences: newItem.selectedSize ? { preferredSize: newItem.selectedSize } : state.userPreferences
            };
          }

          return { 
            items: [...state.items, { ...newItem, cartId }],
            isOpen: true, // Open cart when item added
            userPreferences: newItem.selectedSize ? { preferredSize: newItem.selectedSize } : state.userPreferences
          };
        }),

      removeItem: (cartId) =>
        set((state) => ({
          items: state.items.filter((item) => item.cartId !== cartId),
        })),

      updateQuantity: (cartId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.cartId === cartId
              ? { ...item, quantity: Math.max(1, quantity) } // Min 1
              : item
          ),
        })),

      clearCart: () => set({ items: [] }),

      toggleWishlist: (productId) =>
        set((state) => {
          const exists = state.wishlist.includes(productId);
          return {
            wishlist: exists
              ? state.wishlist.filter((id) => id !== productId)
              : [...state.wishlist, productId],
          };
        }),

      isInWishlist: (productId) => get().wishlist.includes(productId),

      setUserId: (size) => set({ userPreferences: { preferredSize: size } }),

      totalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
      
      totalPrice: () => get().items.reduce((total, item) => {
        const basePrice = item.price;
        const customizationPrice = item.customization?.price || 0;
        return total + ((basePrice + customizationPrice) * item.quantity);
      }, 0),
    }),
    {
      name: 'zenwave-cart-storage',
      partialize: (state) => ({ 
        items: state.items, 
        wishlist: state.wishlist,
        userPreferences: state.userPreferences 
      }), // Don't persist isOpen
    }
  )
);
