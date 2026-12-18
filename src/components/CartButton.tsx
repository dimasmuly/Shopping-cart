import { useCart } from '../context/CartContext';

export function CartButton({ onClick }: { onClick: () => void }) {
  const { totalQuantity } = useCart();

  return (
    <button
      type="button"
      className="cart-button"
      aria-haspopup="dialog"
      aria-label={`Buka keranjang, ${totalQuantity} item`}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 10h18l-2 10H5L3 10ZM8 10l3-6M16 10l-3-6M9.5 14v2.5M14.5 14v2.5" />
      </svg>
      <span className="cart-button__count">{totalQuantity}</span>
    </button>
  );
}
