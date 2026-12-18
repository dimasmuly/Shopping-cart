import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import { formatRupiah } from '../utils/formatRupiah';
import { FruitSlice } from './FruitSlice';

export function ProductList({ products }: { products: Product[] }) {
  const { items, dispatch } = useCart();

  return (
    <ul className="product-list">
      {products.map(({ id, name, price, unit }) => {
        const quantity = items.find((item) => item.id === id)?.quantity ?? 0;

        return (
          <li key={id} className={`product product--${id}`}>
            <FruitSlice id={id} turns={quantity} />
            <div className="product__info">
              <h2>{name}</h2>
              <p>
                <strong>{formatRupiah(price)}</strong> {unit}
              </p>
            </div>
            <button
              type="button"
              className="button"
              aria-describedby={`status-${id}`}
              aria-label={`Tambah ke Keranjang: ${name}`}
              onClick={() => dispatch({ type: 'ADD_ITEM', payload: { id, name, price } })}
            >
              Tambah ke Keranjang
            </button>
            <p id={`status-${id}`} className="product__status" role="status">
              {quantity > 0 && `${quantity} di keranjang`}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
