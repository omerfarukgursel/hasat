export default function AltinKaynakSection() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap px-gutter max-w-container-max mx-auto relative z-10 bg-surface">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Text Column */}
        <div className="space-y-8 gsap-reveal order-2 md:order-1">
          <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container font-label-caps text-label-caps rounded-full border border-secondary/20">
            The Source
          </span>
          <h2 className="font-headline-md text-headline-md text-primary">
            Altın Kaynak: Beyaz Dut
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            The journey begins in the ancient orchards. The white mulberry (Beyaz
            Dut) is meticulously harvested by hand. Sun-kissed and inherently
            sweet, it forms the foundational nectar for our traditional pestil
            and sucuk. The slow reduction process over wood fires concentrates
            its essence without the need for refined sugars.
          </p>
          <button className="group flex items-center gap-4 text-secondary font-label-caps text-label-caps tracking-widest border-b border-secondary pb-1 hover:text-primary hover:border-primary transition-all duration-300">
            <span>DISCOVER THE PROCESS</span>
            <span className="material-symbols-outlined text-[18px] group-hover:translate-x-2 transition-transform">
              east
            </span>
          </button>
        </div>

        {/* Image Column */}
        <div className="relative h-[60vh] md:h-[80vh] w-full rounded-2xl overflow-hidden shadow-2xl gsap-reveal order-1 md:order-2 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Copper pot boiling mulberry molasses"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            src="/images/altin-kaynak-dut.png"
          />
          <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-[2s]" />
        </div>
      </div>
    </section>
  );
}
