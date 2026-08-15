"use client";

import React from "react";
import { useCart } from "../context/CartContext";
import { Product } from "../data/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="bg-primary hover:bg-tertiary text-on-primary px-8 py-4 rounded-full font-label-caps text-label-caps tracking-wider transition-colors duration-300"
    >
      SEPETE EKLE
    </button>
  );
}
