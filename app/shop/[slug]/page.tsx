import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "../../data/products";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import BottomNav from "../../components/BottomNav";
import NoiseOverlay from "../../components/NoiseOverlay";
import ScrollRevealInit from "../../components/ScrollRevealInit";

import AddToCartButton from "../../components/AddToCartButton";

// Bu sayfanın statik olarak oluşturulabilmesi için tüm olası slug'ları belirtiyoruz (opsiyonel, performans için)
export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Aynı kategorideki veya rastgele benzer ürünler önerisi
  const relatedProducts = products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

  return (
    <>
      <NoiseOverlay />
      <ScrollRevealInit />
      <Header />

      <main className="pt-[100px] md:pt-[140px] pb-section-gap-mobile md:pb-section-gap">
        {/* Ürün Detay Bölümü */}
        <section className="px-gutter max-w-container-max mx-auto mb-16 md:mb-24">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors mb-8"
          >
            <span className="material-symbols-outlined text-[16px]">
              arrow_back
            </span>
            MARKETE DÖN
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start gsap-reveal">
            {/* Ürün Görseli */}
            <div className="relative aspect-square md:aspect-[4/5] w-full rounded-2xl overflow-hidden bg-surface-container-low border border-outline-variant/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <div className="absolute top-4 left-4 bg-surface-container-lowest/80 backdrop-blur-sm px-3 py-1 rounded-full border border-outline-variant/30">
                  <span className="font-label-caps text-label-caps text-on-surface text-[10px]">
                    {product.badge}
                  </span>
                </div>
              )}
            </div>

            {/* Ürün Bilgileri ve Satın Alma */}
            <div className="flex flex-col gap-6 md:gap-8 sticky top-[120px]">
              <div>
                <span className="font-label-caps text-label-caps text-secondary tracking-widest mb-3 block">
                  {product.subtitle.toUpperCase()}
                </span>
                <h1 className="font-display-lg-mobile md:font-headline-md text-display-lg-mobile md:text-headline-md text-primary mb-4">
                  {product.name}
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="h-px w-full bg-outline-variant/30" />

              <div className="flex items-center justify-between">
                <span className="font-display-lg-mobile text-display-lg-mobile text-primary">
                  {product.price}
                </span>
                <AddToCartButton product={product} />
              </div>

              {/* Hikaye/Detay */}
              <div className="mt-4 bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/50">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-secondary">
                    history_edu
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-primary">
                    Ürünün Hikayesi
                  </h3>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed opacity-90">
                  {product.story}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benzer Ürünler */}
        <section className="px-gutter max-w-container-max mx-auto border-t border-outline-variant/30 pt-16 md:pt-24">
          <h2 className="font-headline-md text-headline-md text-primary mb-8 gsap-reveal">
            İlginizi Çekebilir
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.map((p, index) => (
              <Link
                key={index}
                href={`/shop/${p.slug}`}
                className="group cursor-pointer gsap-reveal"
              >
                <div className="relative aspect-square overflow-hidden rounded-lg mb-3 bg-surface-container-low">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    alt={p.name}
                    src={p.image}
                    loading="lazy"
                  />
                </div>
                <h3 className="font-headline-sm text-[15px] text-primary group-hover:text-tertiary transition-colors leading-tight">
                  {p.name}
                </h3>
                <p className="font-body-md text-[13px] text-on-surface-variant mt-1">
                  {p.price}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav />
    </>
  );
}
