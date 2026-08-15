import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import NoiseOverlay from "../components/NoiseOverlay";
import ScrollRevealInit from "../components/ScrollRevealInit";
import Link from "next/link";
import { products } from "../data/products";

const categories = [
  { label: "Tümü", value: "all" },
  { label: "Dut Ürünleri", value: "dut" },
  { label: "Kayısı", value: "kayisi" },
  { label: "Kuruyemişler", value: "ceviz" },
];

export default function ShopPage() {
  return (
    <>
      <NoiseOverlay />
      <ScrollRevealInit />
      <Header />

      <main className="pt-[120px] md:pt-[140px] max-w-container-max mx-auto px-gutter pb-section-gap-mobile md:pb-section-gap">
        {/* Page Header */}
        <section className="mb-12 md:mb-20 gsap-reveal">
          <h1 className="font-display-lg-mobile md:font-headline-md text-display-lg-mobile md:text-headline-md text-primary mb-4">
            Yöresel Lezzetler
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            Anadolu&apos;nun güneşinde kurutulmuş kayısılar, zengin pekmezler ve
            el yapımı kuruyemişler. Yüzyıllık geleneklerle hazırlanmış doğal
            lezzetler.
          </p>
        </section>

        {/* Category Filter */}
        <div className="sticky top-[72px] md:top-[88px] z-40 bg-surface/90 backdrop-blur-sm py-4 mb-8 -mx-gutter px-gutter">
          <div className="flex overflow-x-auto gap-3 hide-scrollbar">
            {categories.map((cat, i) => (
              <button
                key={cat.value}
                className={`whitespace-nowrap px-6 py-2 rounded-full font-label-caps text-label-caps border transition-colors ${
                  i === 0
                    ? "border-primary text-on-primary bg-primary"
                    : "border-outline-variant text-on-surface-variant hover:border-primary"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <Link
              key={index}
              href={`/shop/${product.slug}`}
              className="gsap-reveal relative group cursor-pointer"
            >
              <div className="aspect-square w-full overflow-hidden mb-4 bg-surface-container-highest rounded-lg relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt={product.name}
                  loading="lazy"
                  src={product.image}
                />
                {product.badge && (
                  <div className="absolute top-4 left-4 bg-surface-container-lowest/80 backdrop-blur-sm px-3 py-1 rounded-full border border-outline-variant/30">
                    <span className="font-label-caps text-label-caps text-on-surface text-[10px]">
                      {product.badge}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="font-headline-sm text-[20px] text-primary group-hover:text-tertiary transition-colors">
                    {product.name}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                    {product.subtitle}
                  </p>
                </div>
                <span className="font-body-md text-body-md text-primary whitespace-nowrap ml-4">
                  {product.price}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
      <BottomNav />
    </>
  );
}
