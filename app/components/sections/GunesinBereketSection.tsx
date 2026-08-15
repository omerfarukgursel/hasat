export default function GunesinBereketSection() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap bg-surface-container-low overflow-hidden relative">
      {/* Section Header */}
      <div className="px-gutter max-w-container-max mx-auto mb-16 text-center gsap-reveal">
        <h2 className="font-headline-md text-headline-md text-primary mb-4">
          Güneşin Bereketi
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
          Apricots dried on the roofs of Malatya, absorbing the intense
          Anatolian summer sun. A preservation method unchanged for millennia.
        </p>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="flex flex-nowrap overflow-x-auto gap-8 px-gutter pb-12 snap-x snap-mandatory hide-scrollbar">
        {/* Card 1 - Sun-Dried Apricots */}
        <div className="min-w-[85vw] md:min-w-[40vw] flex-shrink-0 snap-center relative rounded-xl overflow-hidden aspect-[4/5] md:aspect-square group cursor-pointer gsap-reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Sun drying apricots on traditional kilims"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
            src="/images/gunesin-bereket-kayisi.png"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
          <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <span className="text-secondary-fixed font-label-caps text-label-caps mb-2 block">
              Gün Kurusu
            </span>
            <h3 className="font-headline-sm text-headline-sm text-surface-bright mb-2">
              Sun-Dried Apricots
            </h3>
            <p className="font-body-md text-body-md text-surface-variant/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
              Naturally sweet, dark, and intensely flavored.
            </p>
          </div>
        </div>

        {/* Card 2 - Mountain Figs */}
        <div className="min-w-[85vw] md:min-w-[40vw] flex-shrink-0 snap-center relative rounded-xl overflow-hidden aspect-[4/5] md:aspect-square group cursor-pointer gsap-reveal">
          <div
            className="absolute inset-0 bg-cover bg-center w-full h-full transition-transform duration-[1.5s] group-hover:scale-105"
            style={{
              backgroundImage: `url("/images/incir.png")`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
          <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <span className="text-secondary-fixed font-label-caps text-label-caps mb-2 block">
              Aydın İnciri
            </span>
            <h3 className="font-headline-sm text-headline-sm text-surface-bright mb-2">
              Mountain Figs
            </h3>
            <p className="font-body-md text-body-md text-surface-variant/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
              Delicate skin, honey-like interior.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
