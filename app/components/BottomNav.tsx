"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function BottomNav() {
  const pathname = usePathname();
  const { openCart, cartCount } = useCart();

  const tabs = [
    { href: "/", icon: "home", label: "Ana Sayfa" },
    { href: "/shop", icon: "local_mall", label: "Market" },
    { href: "/hakkimizda", icon: "groups", label: "Hakkımızda" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center py-3 px-margin-mobile z-50 md:hidden bg-surface-container shadow-[0_-4px_40px_rgba(45,38,34,0.04)]">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.label}
            className={`flex flex-col items-center justify-center tap-highlight-transparent active:scale-95 group ${
              isActive
                ? "text-secondary scale-110"
                : "text-on-surface-variant opacity-70 hover:opacity-100 transition-all duration-300"
            }`}
            href={tab.href}
          >
            <span
              className="material-symbols-outlined text-[24px] mb-1 transition-transform group-hover:-translate-y-1"
              style={{
                fontVariationSettings: `"FILL" ${isActive ? 1 : 0}`,
              }}
            >
              {tab.icon}
            </span>
            <span className="font-label-caps text-label-caps text-[10px]">
              {tab.label}
            </span>
          </Link>
        );
      })}

      {/* Cart Button */}
      <button
        onClick={openCart}
        className="flex flex-col items-center justify-center tap-highlight-transparent active:scale-95 group text-on-surface-variant opacity-70 hover:opacity-100 transition-all duration-300 relative"
      >
        <span
          className="material-symbols-outlined text-[24px] mb-1 transition-transform group-hover:-translate-y-1"
          style={{ fontVariationSettings: `"FILL" 0` }}
        >
          shopping_bag
        </span>
        <span className="font-label-caps text-label-caps text-[10px]">
          Sepet
        </span>
        {cartCount > 0 && (
          <span className="absolute top-0 right-0 min-w-[16px] h-[16px] px-1 bg-tertiary text-on-primary text-[9px] font-bold rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>
    </nav>
  );
}
