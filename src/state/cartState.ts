import { atom, selector } from 'recoil';
import type { CartItem } from '../types';

export const cartState = atom<CartItem[]>({
  key: 'cartState',
  default: [],
});

// Total dihitung dari isi keranjang, tidak disimpan terpisah, jadi tidak mungkin berbeda dari isinya.
export const cartTotalPriceState = selector<number>({
  key: 'cartTotalPriceState',
  get: ({ get }) => get(cartState).reduce((total, item) => total + item.price * item.quantity, 0),
});

export const cartTotalQuantityState = selector<number>({
  key: 'cartTotalQuantityState',
  get: ({ get }) => get(cartState).reduce((total, item) => total + item.quantity, 0),
});
