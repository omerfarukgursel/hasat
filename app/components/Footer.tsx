import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative w-full mt-section-gap bg-surface-container-highest py-section-gap-mobile md:py-section-gap">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter px-gutter max-w-container-max mx-auto">
        {/* Brand / Copyright */}
        <div className="space-y-4 col-span-1 md:col-span-2 lg:col-span-1">
          <h4 className="font-display-lg text-headline-sm text-primary">
            ANATOLIA
          </h4>
          <p className="font-body-md text-body-md text-on-surface-variant">
            © 2024 Anatolian Slow-Living.
            <br />
            Handcrafted Heritage.
          </p>
        </div>

        {/* Links Column 1 - Sayfalar */}
        <div className="flex flex-col gap-4">
          <span className="font-label-caps text-label-caps text-primary mb-2">
            Sayfalar
          </span>
          <Link
            className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
            href="/"
          >
            Ana Sayfa
          </Link>

          <Link
            className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
            href="/shop"
          >
            Market
          </Link>
        </div>

        {/* Links Column 2 - Hikayemiz */}
        <div className="flex flex-col gap-4">
          <span className="font-label-caps text-label-caps text-primary mb-2">
            Hikayemiz
          </span>
          <Link
            className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
            href="/shop/cevizli-sucuk"
          >
            Cevizli Sucuk Yapımı
          </Link>
          <Link
            className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
            href="/shop/dut-pekmezi"
          >
            Dut Pekmezi
          </Link>
          <Link
            className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
            href="/shop/gun-kurusu-kayisi"
          >
            Kayısı Kurutma
          </Link>
        </div>

        {/* Links Column 3 - İletişim */}
        <div className="flex flex-col gap-4">
          <span className="font-label-caps text-label-caps text-primary mb-2">
            İletişim
          </span>
          <a
            className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Bize Ulaşın
          </a>
          <a
            className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Sipariş Takibi
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-outline-variant/30 px-gutter py-6 max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-4 mt-12">
        <p className="font-body-md text-body-md text-on-surface-variant text-sm">
          © 2024 Anatolian Slow-Living. Handcrafted Heritage.
        </p>
      </div>
    </footer>
  );
}
