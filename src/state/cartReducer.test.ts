import { describe, expect, it } from 'vitest';
import type { CartItem } from '../types';
import { cartReducer } from './cartReducer';

const jeruk = { id: 'jeruk', name: 'Jeruk', price: 28000 };
const kiwi = { id: 'kiwi', name: 'Kiwi', price: 45000 };

describe('cartReducer', () => {
  it('ADD_ITEM menambah produk baru dengan quantity 1', () => {
    expect(cartReducer([], { type: 'ADD_ITEM', payload: jeruk })).toEqual([{ ...jeruk, quantity: 1 }]);
  });

  it('ADD_ITEM pada produk yang sama menambah quantity, bukan baris baru', () => {
    const cart = [{ ...jeruk, quantity: 1 }, { ...kiwi, quantity: 1 }];
    expect(cartReducer(cart, { type: 'ADD_ITEM', payload: jeruk })).toEqual([
      { ...jeruk, quantity: 2 },
      { ...kiwi, quantity: 1 },
    ]);
  });

  it('ADD_ITEM hanya menyimpan id, name, price, dan quantity', () => {
    const product = { ...jeruk, unit: 'per kg' };
    const [item] = cartReducer([], { type: 'ADD_ITEM', payload: product });
    expect(Object.keys(item)).toEqual(['id', 'name', 'price', 'quantity']);
  });

  it('REMOVE_ITEM menghapus produk berdasarkan ID berapa pun quantity-nya', () => {
    const cart = [{ ...jeruk, quantity: 3 }, { ...kiwi, quantity: 1 }];
    expect(cartReducer(cart, { type: 'REMOVE_ITEM', payload: { id: 'jeruk' } })).toEqual([{ ...kiwi, quantity: 1 }]);
  });

  it('REMOVE_ITEM dengan ID yang tidak ada tidak mengubah isi keranjang', () => {
    const cart = [{ ...jeruk, quantity: 1 }];
    expect(cartReducer(cart, { type: 'REMOVE_ITEM', payload: { id: 'durian' } })).toEqual(cart);
  });

  it('CLEAR_CART mengosongkan keranjang', () => {
    expect(cartReducer([{ ...jeruk, quantity: 2 }], { type: 'CLEAR_CART' })).toEqual([]);
  });

  it('tidak mengubah state lama', () => {
    const cart: CartItem[] = [Object.freeze({ ...jeruk, quantity: 1 })];
    Object.freeze(cart);
    cartReducer(cart, { type: 'ADD_ITEM', payload: jeruk });
    expect(cart).toEqual([{ ...jeruk, quantity: 1 }]);
  });
});
