import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BottomNav from "./components/BottomNav";
import NoiseOverlay from "./components/NoiseOverlay";
import ShaderBackground from "./components/ShaderBackground";
import ScrollRevealInit from "./components/ScrollRevealInit";
import HeroSection from "./components/sections/HeroSection";

import { products } from "./data/products";

export default function Home() {
  // İlk 2 ürünü öne çıkan olarak göster
  const featured = [products[0], products[4]];

  return (
    <>
      <NoiseOverlay />
      <ShaderBackground />
      <ScrollRevealInit />
      <Header />

      <main>
        {/* Hero */}
        <HeroSection />



        {/* Öne Çıkan Ürün Hikayeleri */}
        <section className="py-section-gap-mobile md:py-section-gap bg-surface-container-low">
          <div className="px-gutter max-w-container-max mx-auto">
            <div className="mb-12 gsap-reveal">
              <span className="font-label-caps text-label-caps text-secondary tracking-widest border-l-2 border-secondary pl-4 mb-4 block">
                HİKAYEMİZ
              </span>
              <h2 className="font-headline-md text-headline-md text-primary mt-4">
                Gelenekten Gelen Lezzet
              </h2>
            </div>

            <div className="space-y-16 md:space-y-24">
              {featured.map((product, index) => {
                const isReversed = index % 2 === 1;
                return (
                  <div
                    key={product.slug}
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center gsap-reveal ${
                      isReversed ? "lg:[direction:rtl]" : ""
                    }`}
                  >
                    {/* Image */}
                    <div
                      className={`relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg group ${
                        isReversed ? "lg:[direction:ltr]" : ""
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                        alt={product.name}
                        src={product.image}
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-[2s]" />
                    </div>

                    {/* Text */}
                    <div
                      className={`space-y-4 ${
                        isReversed ? "lg:[direction:ltr]" : ""
                      }`}
                    >
                      <h3 className="font-display-lg-mobile md:font-headline-md text-display-lg-mobile md:text-headline-md text-primary leading-tight">
                        {product.name}
                      </h3>
                      <div className="h-px w-12 bg-outline-variant" />
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        {product.description}
                      </p>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed opacity-75 line-clamp-3">
                        {product.story}
                      </p>
                      <Link
                        href={`/shop/${product.slug}`}
                        className="group/btn inline-flex items-center gap-3 text-secondary font-label-caps text-label-caps tracking-widest border-b border-secondary pb-1 hover:text-primary hover:border-primary transition-all duration-300 mt-2"
                      >
                        <span>DEVAMINI OKU</span>
                        <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-2 transition-transform">
                          east
                        </span>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Market Ürünleri */}
        <section className="py-section-gap-mobile md:py-section-gap bg-surface border-t border-surface-variant">
          <div className="px-gutter max-w-container-max mx-auto">
            <div className="flex justify-between items-end mb-12 gsap-reveal">
              <div>
                <h2 className="font-headline-md text-headline-md text-primary mb-2">
                  Market
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Tüm ürünlerimizi keşfedin.
                </p>
              </div>
              <a
                className="hidden md:flex items-center gap-2 text-secondary font-label-caps text-label-caps hover:text-primary transition-colors"
                href="/shop"
              >
                TÜMÜNÜ GÖR
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.slice(0, 8).map((product, index) => (
                <a
                  key={index}
                  href={`/shop/${product.slug}`}
                  className="group cursor-pointer gsap-reveal"
                >
                  <div className="relative aspect-square overflow-hidden rounded-lg mb-3 bg-surface-container-low">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      alt={product.name}
                      src={product.image}
                      loading="lazy"
                    />
                    {product.badge && (
                      <div className="absolute top-3 left-3 bg-surface-container-lowest/80 backdrop-blur-sm px-2 py-0.5 rounded-full border border-outline-variant/30">
                        <span className="font-label-caps text-label-caps text-on-surface text-[9px]">
                          {product.badge}
                        </span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-headline-sm text-[15px] text-primary group-hover:text-tertiary transition-colors leading-tight">
                    {product.name}
                  </h3>
                  <p className="font-body-md text-[13px] text-on-surface-variant mt-1">
                    {product.subtitle} • {product.price}
                  </p>
                </a>
              ))}
            </div>

            {/* Mobile View All */}
            <div className="mt-8 text-center md:hidden gsap-reveal">
              <a
                className="inline-flex items-center gap-2 text-secondary font-label-caps text-label-caps border border-secondary px-6 py-3 rounded-sm hover:bg-secondary hover:text-on-secondary transition-colors"
                href="/shop"
              >
                TÜMÜNÜ GÖR
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav />
    </>
  );
}
