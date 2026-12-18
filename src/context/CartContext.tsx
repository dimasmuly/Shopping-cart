import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';
import { RecoilRoot, useRecoilState, useRecoilValue } from 'recoil';
import { cartReducer, type CartAction } from '../state/cartReducer';
import { cartState, cartTotalPriceState, cartTotalQuantityState } from '../state/cartState';
import type { CartItem } from '../types';

interface CartContextValue {
  items: CartItem[];
  totalPrice: number;
  totalQuantity: number;
  dispatch: (action: CartAction) => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

/** Menghubungkan state di Recoil ke CartContext. */
function CartContextBridge({ children }: { children: ReactNode }) {
  const [items, setItems] = useRecoilState(cartState);
  const totalPrice = useRecoilValue(cartTotalPriceState);
  const totalQuantity = useRecoilValue(cartTotalQuantityState);

  const dispatch = useCallback(
    (action: CartAction) => setItems((current) => cartReducer(current, action)),
    [setItems],
  );

  const value = useMemo(
    () => ({ items, totalPrice, totalQuantity, dispatch }),
    [items, totalPrice, totalQuantity, dispatch],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function CartProvider({ children }: { children: ReactNode }) {
  return (
    <RecoilRoot>
      <CartContextBridge>{children}</CartContextBridge>
    </RecoilRoot>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart harus dipakai di dalam CartProvider');
  return context;
}
