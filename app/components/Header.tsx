"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { openCart, cartCount } = useCart();

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md transition-all duration-500 ease-in-out">
      <div className="flex justify-between items-center px-gutter py-4 w-full max-w-container-max mx-auto">
        {/* Menu Button */}
        <button
          aria-label="Menu"
          className="text-primary hover:text-secondary transition-colors duration-500 flex items-center justify-center p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-outline"
        >
          <span
            className="material-symbols-outlined font-light text-[28px]"
            style={{ fontVariationSettings: '"FILL" 0' }}
          >
            menu
          </span>
        </button>

        {/* Logo */}
        <Link
          className="font-display-lg text-headline-md tracking-tighter text-primary hover:opacity-80 transition-opacity"
          href="/"
        >
          ANATOLIA
        </Link>

        {/* Cart Button */}
        <button
          aria-label="Cart"
          onClick={openCart}
          className="text-primary hover:text-secondary transition-colors duration-500 flex items-center justify-center p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-outline relative"
        >
          <span
            className="material-symbols-outlined font-light text-[28px]"
            style={{ fontVariationSettings: '"FILL" 0' }}
          >
            shopping_bag
          </span>
          {cartCount > 0 && (
            <span className="absolute top-1 right-0 min-w-4 h-4 px-1 bg-tertiary text-on-primary text-[10px] font-bold rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      <nav className="hidden md:flex justify-center gap-8 pb-4 w-full max-w-container-max mx-auto">
        <Link
          className="text-primary font-bold font-label-caps text-label-caps"
          href="/"
        >
          Ana Sayfa
        </Link>

        <Link
          className="text-on-surface-variant hover:text-secondary transition-colors duration-500 font-label-caps text-label-caps"
          href="/shop"
        >
          Market
        </Link>
        <Link
          className="text-on-surface-variant hover:text-secondary transition-colors duration-500 font-label-caps text-label-caps"
          href="/hakkimizda"
        >
          Hakkımızda
        </Link>
      </nav>
    </header>
  );
}
