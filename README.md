# Keranjang Belanja Toko Online

Frontend keranjang belanja dengan React 18, TypeScript, dan Recoil. Pengguna bisa menambah produk, melihat isi keranjang beserta totalnya, menghapus produk, dan mengosongkan keranjang.

## Menjalankan

Butuh Node.js 20.19+ atau 22.12+.

```bash
npm install
npm run dev      # buka http://localhost:5173
npm test         # unit test dan test interaksi
npm run build    # type check dan build production
```

## Struktur

| File | Isi |
|---|---|
| `src/state/cartState.ts` | Atom Recoil untuk isi keranjang, selector untuk total harga dan total item |
| `src/state/cartReducer.ts` | Aksi `ADD_ITEM`, `REMOVE_ITEM`, dan `CLEAR_CART` sebagai fungsi murni |
| `src/context/CartContext.tsx` | `CartContext`, `CartProvider`, dan hook `useCart` |
| `src/components/ProductList.tsx` | Daftar produk dengan tombol "Tambah ke Keranjang" |
| `src/components/Cart.tsx` | Isi keranjang dan total harga |
| `src/components/CartButton.tsx` | Ikon keranjang dan jumlah total item |

## Alur state

```
komponen  -> dispatch({ type: 'ADD_ITEM', ... })   lewat useCart()
          -> cartReducer menghitung isi keranjang baru
          -> disimpan di atom Recoil (cartState)
          -> selector menghitung ulang total
          -> CartContext meneruskan hasilnya ke semua komponen
```

## Keputusan teknis

- **Context dan Recoil dipakai bersama** karena brief meminta keduanya. Recoil menjadi satu-satunya tempat penyimpanan state, sedangkan `CartContext` menjadi pintu aksesnya. Komponen tidak bergantung langsung pada Recoil, jadi library state bisa diganti tanpa mengubah komponen.
- **React 18, bukan 19.** Hook dari rilis terakhir Recoil (0.7.7) error di React 19 karena memakai API internal React yang sudah dihapus.
- **Total tidak disimpan sebagai state**, tetapi dihitung oleh selector dari isi keranjang.
- **`ADD_ITEM` pada produk yang sudah ada** menambah `quantity`, bukan membuat baris baru.
- **`REMOVE_ITEM` menghapus produk seluruhnya**, berapa pun `quantity`-nya, sesuai brief "hapus produk berdasarkan ID".
- **Isi keranjang tidak disimpan setelah halaman dimuat ulang**, karena tidak diminta di brief.
