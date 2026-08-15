export default function UstalikSection() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap px-gutter max-w-container-max mx-auto relative z-10 bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        {/* Image Column */}
        <div className="lg:col-span-7 h-[70vh] rounded-tr-[4rem] rounded-bl-[4rem] overflow-hidden relative shadow-lg gsap-reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Traditional Anatolian walnut sausage (Cevizli Sucuk) hanging to dry in a rustic stone kitchen"
            className="absolute inset-0 w-full h-full object-cover hover:scale-110 transition-transform duration-[3s] ease-out"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD22p-O_31o1r4yOAjiCNpXaqwG4MxETH4l2RcrC9pgHVJlOGlXCFrTL9wLqlQX4Zj8wyXathHYDgVIB1ue-1SAbe1YSRMQ7D5M6FoGG1HAUXO-4pOh1ZgX2LS669O1v2uehCVApyJdsTlTq651IxP5BweUvkNLH68DAj0m0stBDy6sZD8fOYJYrVVEQ_zn-x65VMfRBGe1WaGNdorkX78tqXGidzTNrCsRJhRFzuhzmsvimhwHbICa4Q"
          />
          {/* Subtle overlay for editorial feel */}
          <div className="absolute inset-0 bg-tertiary/10 mix-blend-multiply pointer-events-none" />
        </div>

        {/* Text Column */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-center px-4 lg:px-0 gsap-reveal">
          <span className="font-label-caps text-label-caps text-secondary tracking-widest border-l-2 border-secondary pl-4">
            THE CRAFT
          </span>
          <h2 className="font-display-lg-mobile md:font-headline-md text-display-lg-mobile md:text-headline-md text-primary leading-tight">
            Ustalık: Cevizli Sucuk
          </h2>
          <div className="h-px w-16 bg-outline-variant my-4" />
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Hand-strung premium walnuts are repeatedly dipped into a simmering
            cauldron of mulberry must (şıra). Each layer is allowed to dry
            slightly before the next dip, creating a thick, chewy, and deeply
            flavorful traditional confection known as Cevizli Sucuk.
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed opacity-80">
            No refined sugar, no artificial thickeners. Just patience, fire, and
            the pure essence of the fruit.
          </p>
          <div className="pt-8">
            <a
              className="inline-block bg-tertiary hover:bg-on-tertiary-fixed text-on-tertiary px-8 py-4 rounded-sm font-label-caps text-label-caps tracking-wider transition-colors duration-300"
              href="#"
            >
              EXPLORE THE COLLECTION
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
