"use client";

import React from "react";
import { useCart } from "../context/CartContext";
import Image from "next/image";
import Link from "next/link";

export default function CartDrawer() {
  const { isCartOpen, closeCart, cart, updateQuantity, removeFromCart, cartTotal } =
    useCart();

  return (
    <>
      {/* Backdrop overlay */}
      {isCartOpen && (
        <div
          className="fixed inset-0 bg-scrim/40 backdrop-blur-sm z-[100] transition-opacity"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[90%] md:w-[400px] bg-surface z-[101] shadow-xl transition-transform duration-500 ease-in-out flex flex-col ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-outline-variant/30">
          <h2 className="font-headline-sm text-headline-sm text-primary">
            Sepetim
          </h2>
          <button
            onClick={closeCart}
            className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center hover:bg-surface-container-highest transition-colors text-on-surface-variant"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-70">
              <span className="material-symbols-outlined text-[64px] mb-4 text-outline">
                shopping_bag
              </span>
              <p className="font-body-lg text-body-lg text-on-surface">
                Sepetiniz henüz boş.
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                Anadolu'nun eşsiz lezzetlerini keşfetmeye başlayın.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-8 bg-primary hover:bg-tertiary text-on-primary px-6 py-3 rounded-full font-label-caps text-label-caps transition-colors"
              >
                MARKETE GİT
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <div
                  key={item.product.slug}
                  className="flex gap-4 p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest"
                >
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-surface-container flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-headline-sm text-[14px] text-primary leading-tight">
                          {item.product.name}
                        </h3>
                        <span className="font-body-md text-[12px] text-on-surface-variant mt-1 block">
                          {item.product.price}
                        </span>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.slug)}
                        className="text-on-surface-variant hover:text-error transition-colors p-1"
                        title="Sil"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          delete
                        </span>
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-outline-variant/50 rounded-full overflow-hidden bg-surface">
                        <button
                          onClick={() => updateQuantity(item.product.slug, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-primary hover:bg-surface-container-low transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px]">remove</span>
                        </button>
                        <span className="w-8 text-center font-body-md text-[14px] font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.slug, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-primary hover:bg-surface-container-low transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px]">add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Footer / Checkout */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-outline-variant/30 bg-surface-container-lowest">
            <div className="flex items-center justify-between mb-4">
              <span className="font-body-lg text-body-lg text-on-surface-variant">
                Toplam
              </span>
              <span className="font-headline-md text-headline-md text-primary">
                ₺{cartTotal.toLocaleString("tr-TR")}
              </span>
            </div>
            <button className="w-full bg-primary hover:bg-tertiary text-on-primary py-4 rounded-xl font-label-caps text-label-caps tracking-wider transition-colors duration-300">
              SİPARİŞİ TAMAMLA
            </button>
          </div>
        )}
      </div>
    </>
  );
}
