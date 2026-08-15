"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { products } from "../../data/products";

export default function ProductCarouselSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    return () => el.removeEventListener("scroll", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.7;
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  // Drag-to-scroll
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.pageX;
    scrollStart.current = scrollRef.current?.scrollLeft ?? 0;
    if (scrollRef.current) scrollRef.current.style.cursor = "grabbing";
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    const walk = (e.pageX - startX.current) * 1.5;
    scrollRef.current.scrollLeft = scrollStart.current - walk;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    if (scrollRef.current) scrollRef.current.style.cursor = "grab";
  };

  return (
    <section className="py-section-gap-mobile md:py-section-gap bg-surface-bright border-t border-surface-variant">
      <div className="max-w-container-max mx-auto">
        {/* Section Header */}
        <div className="flex justify-between items-end mb-12 px-gutter gsap-reveal">
          <div>
            <h2 className="font-headline-md text-headline-md text-primary mb-2">
              Ürünlerimiz
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Anadolu&apos;nun bereketli topraklarından sofranıza.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className={`p-2 rounded-full border border-outline-variant transition-all ${
                canScrollLeft
                  ? "text-primary hover:bg-surface-container"
                  : "text-outline-variant/40 cursor-default"
              }`}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
            >
              <span className="material-symbols-outlined text-[20px]">
                arrow_back
              </span>
            </button>
            <button
              onClick={() => scroll("right")}
              className={`p-2 rounded-full border border-outline-variant transition-all ${
                canScrollRight
                  ? "text-primary hover:bg-surface-container"
                  : "text-outline-variant/40 cursor-default"
              }`}
              disabled={!canScrollRight}
              aria-label="Scroll right"
            >
              <span className="material-symbols-outlined text-[20px]">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Container */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-3 px-gutter pb-4 snap-x snap-mandatory hide-scrollbar cursor-grab select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/urunlerimiz#${product.slug}`}
              className="min-w-[180px] w-[180px] md:min-w-[220px] md:w-[220px] flex-shrink-0 snap-start group"
              draggable={false}
            >
              <div className="relative aspect-square overflow-hidden rounded-lg mb-1.5 bg-surface-container-low">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={product.name}
                  src={product.image}
                  draggable={false}
                />
                {product.badge && (
                  <div className="absolute top-1 left-1 bg-surface-container-lowest/80 backdrop-blur-sm px-1.5 py-0.5 rounded-full border border-outline-variant/30">
                    <span className="font-label-caps text-on-surface text-[7px] leading-none">
                      {product.badge}
                    </span>
                  </div>
                )}
              </div>
              <h3 className="font-headline-sm text-[12px] text-primary group-hover:text-tertiary transition-colors leading-tight truncate">
                {product.name}
              </h3>
              <p className="font-body-md text-[11px] text-on-surface-variant mt-0.5 truncate">
                {product.price}
              </p>
            </Link>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-4 text-center gsap-reveal px-gutter">
          <Link
            className="inline-flex items-center gap-2 text-secondary font-label-caps text-label-caps border border-secondary px-6 py-3 rounded-sm hover:bg-secondary hover:text-on-secondary transition-colors"
            href="/urunlerimiz"
          >
            TÜMÜNÜ GÖR
            <span className="material-symbols-outlined text-[16px]">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
