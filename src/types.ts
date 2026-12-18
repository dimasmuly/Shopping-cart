/** Struktur data produk di dalam keranjang, sesuai brief. */
export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

/** Produk di katalog. `unit` hanya untuk tampilan, tidak ikut masuk ke keranjang. */
export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
}
