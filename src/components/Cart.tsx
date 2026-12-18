import { useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { formatRupiah } from '../utils/formatRupiah';
import { FruitSlice } from './FruitSlice';

interface CartProps {
  open: boolean;
  onClose: () => void;
}

export function Cart({ open, onClose }: CartProps) {
  const { items, totalPrice, totalQuantity, dispatch } = useCart();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Tombol yang baru ditekan ikut hilang, jadi fokus dipindahkan ke judul keranjang.
  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id } });
    titleRef.current?.focus();
  };
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    titleRef.current?.focus();
  };

  return (
    <dialog
      ref={dialogRef}
      className="cart"
      aria-labelledby="cart-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="cart__panel">
        <header className="cart__header">
          <h2 id="cart-title" ref={titleRef} tabIndex={-1}>
            Keranjang
          </h2>
          <button type="button" className="text-button" onClick={onClose}>
            Tutup
          </button>
        </header>

        {items.length === 0 ? (
          <div className="cart__empty">
            <p>Keranjang masih kosong. Pilih buah dari daftar untuk mulai belanja.</p>
            <button type="button" className="button" onClick={onClose}>
              Lihat daftar buah
            </button>
          </div>
        ) : (
          <>
            <ul className="cart__items">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <FruitSlice id={item.id} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>
                      {item.quantity} × {formatRupiah(item.price)}
                    </p>
                  </div>
                  <div className="cart-item__end">
                    <strong>{formatRupiah(item.price * item.quantity)}</strong>
                    <button
                      type="button"
                      className="text-button"
                      aria-label={`Hapus ${item.name}`}
                      onClick={() => removeItem(item.id)}
                    >
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="cart__footer">
              <p className="cart__total">
                <span>Total ({totalQuantity} item)</span>
                <strong data-testid="cart-total">{formatRupiah(totalPrice)}</strong>
              </p>
              <button type="button" className="button button--quiet" onClick={clearCart}>
                Kosongkan keranjang
              </button>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
