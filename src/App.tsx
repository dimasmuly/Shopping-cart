import { useState } from 'react';
import { Cart } from './components/Cart';
import { CartButton } from './components/CartButton';
import { ProductList } from './components/ProductList';
import { CartProvider } from './context/CartContext';
import { products } from './data/products';

export function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <header className="site-header">
        <p className="site-header__name">Belah</p>
        <CartButton onClick={() => setIsCartOpen(true)} />
      </header>
      <main>
        <div className="intro">
          <h1>Lihat isinya dulu, baru beli.</h1>
          <p>Semua buah kami belah supaya kamu tahu persis apa yang dibawa pulang.</p>
        </div>
        <ProductList products={products} />
      </main>
      <Cart open={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </CartProvider>
  );
}
