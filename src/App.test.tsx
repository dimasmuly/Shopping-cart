import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { App } from './App';

const add = (name: string) => screen.getByRole('button', { name: `Tambah ke Keranjang: ${name}` });
const cartButton = () => screen.getByRole('button', { name: /buka keranjang/i });

// Intl memakai spasi khusus setelah "Rp", jadi spasi diabaikan saat membandingkan.
const totalText = () => screen.getByTestId('cart-total').textContent?.replace(/\s/g, '');

it('menambah produk lalu menampilkan jumlah item dan total harga', async () => {
  const user = userEvent.setup();
  render(<App />);
  expect(cartButton()).toHaveTextContent('0');

  await user.click(add('Jeruk Medan'));
  await user.click(add('Jeruk Medan'));
  await user.click(add('Kiwi hijau'));
  expect(cartButton()).toHaveTextContent('3');

  await user.click(cartButton());
  expect(within(screen.getByRole('dialog')).getAllByRole('listitem')).toHaveLength(2);
  expect(totalText()).toBe('Rp101.000');
});

it('menghapus satu produk lalu mengosongkan keranjang', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(add('Jeruk Medan'));
  await user.click(add('Kiwi hijau'));
  await user.click(add('Manggis'));
  await user.click(cartButton());

  await user.click(screen.getByRole('button', { name: 'Hapus Jeruk Medan' }));
  expect(totalText()).toBe('Rp80.000');

  await user.click(screen.getByRole('button', { name: 'Kosongkan keranjang' }));
  expect(screen.getByText(/keranjang masih kosong/i)).toBeInTheDocument();
});
