import type { CartItem } from '../types';

export type CartAction =
  | { type: 'ADD_ITEM'; payload: Omit<CartItem, 'quantity'> }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'CLEAR_CART' };

/** Fungsi murni: menerima isi keranjang dan aksi, mengembalikan isi keranjang yang baru. */
export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { id, name, price } = action.payload;
      const alreadyInCart = items.some((item) => item.id === id);

      return alreadyInCart
        ? items.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
        : [...items, { id, name, price, quantity: 1 }];
    }
    case 'REMOVE_ITEM':
      return items.filter((item) => item.id !== action.payload.id);
    case 'CLEAR_CART':
      return [];
  }
}
