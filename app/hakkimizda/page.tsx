import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import NoiseOverlay from "../components/NoiseOverlay";
import ScrollRevealInit from "../components/ScrollRevealInit";
import Image from "next/image";

export default function BizKimizPage() {
  return (
    <>
      <NoiseOverlay />
      <ScrollRevealInit />
      <Header />

      <main className="relative pt-[120px] md:pt-[160px] pb-section-gap-mobile md:pb-section-gap min-h-screen">
        {/* Arka plan silüeti */}
        <div className="fixed inset-0 z-[-1] opacity-[0.55] pointer-events-none">
          <Image
            src="/images/hero-g.png"
            alt="Background silhouette"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        <div className="px-gutter max-w-container-max mx-auto relative z-10">
          {/* Başlık */}
          <div className="text-center mb-16 md:mb-24 gsap-reveal">
            <span className="font-label-caps text-label-caps text-secondary tracking-widest mb-4 block">
              HAKKIMIZDA
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary max-w-3xl mx-auto">
              Köklerimiz Anadolu'da, Yüzümüz Gelecekte
            </h1>
          </div>

          {/* Hikaye Metni ve Fotoğraf */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24 md:mb-32">
            <div className="gsap-reveal space-y-6">
              <h2 className="font-headline-md text-headline-md text-primary">
                Biz Kimiz?
              </h2>
              <div className="h-px w-12 bg-secondary" />
              <div className="font-body-lg text-body-lg text-on-surface-variant space-y-4 leading-relaxed">
                <p>
                  [Buraya markanızın kuruluş hikayesini yazabilirsiniz. Örneğin:
                  Hasat, Anadolu'nun bereketli topraklarından doğan,
                  geleneksel lezzetleri modern sofralara taşımayı amaçlayan bir
                  girişimdir.]
                </p>
                <p>
                  [Buraya ne yaptığınızı ekleyebilirsiniz. Örneğin: Tamamen doğal
                  yollarla üretilen cevizli sucuklarımızdan, güneşte kurutulmuş
                  meyvelerimize kadar her ürünümüzde saflığı ve kaliteyi ön
                  planda tutuyoruz.]
                </p>
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-surface-container-low gsap-reveal">
              {/* TODO: Kendi fotoğrafınızı ekleyin */}
              <div className="absolute inset-0 flex items-center justify-center text-on-surface-variant/50 border-2 border-dashed border-outline-variant/30 m-4 rounded-xl">
                <div className="text-center">
                  <span className="material-symbols-outlined text-[48px] mb-2">
                    add_photo_alternate
                  </span>
                  <p className="font-label-caps text-label-caps">
                    FOTOĞRAF ALANI
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Değerlerimiz Grid */}
          <div className="bg-surface-container-lowest rounded-3xl p-8 md:p-16 border border-outline-variant/30 gsap-reveal">
            <div className="text-center mb-12">
              <h2 className="font-headline-md text-headline-md text-primary">
                Değerlerimiz
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center">
              <div>
                <span className="material-symbols-outlined text-[40px] text-secondary mb-4">
                  eco
                </span>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                  100% Doğal
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Hiçbir koruyucu veya katkı maddesi kullanmadan, tıpkı
                  atalarımızın yaptığı gibi üretiyoruz.
                </p>
              </div>

              <div>
                <span className="material-symbols-outlined text-[40px] text-secondary mb-4">
                  handshake
                </span>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                  Yerel Üreticiye Destek
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Malzemelerimizi doğrudan kendi bahçelerimizden ve güvendiğimiz
                  yerel çiftçilerden sağlıyoruz.
                </p>
              </div>

              <div>
                <span className="material-symbols-outlined text-[40px] text-secondary mb-4">
                  restaurant_menu
                </span>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                  Geleneksel Lezzet
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Yüzlerce yıllık tarifleri, aynı özen ve sabırla hazırlayarak
                  sofralarınıza ulaştırıyoruz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <BottomNav />
    </>
  );
}
