export interface Product {
  name: string;
  slug: string;
  subtitle: string;
  price: string;
  image: string;
  badge: string | null;
  description: string;
  story: string;
}

export const products: Product[] = [
  {
    name: "Geleneksel Cevizli Sucuk",
    slug: "cevizli-sucuk",
    subtitle: "Walnut & Mulberry Molasses",
    price: "₺450",
    image: "/images/product-sucuk.png",
    badge: null,
    description:
      "İpliğe dizilen cevizler, kaynayan dut pekmezine defalarca daldırılarak hazırlanan geleneksel Anadolu tatlısı.",
    story:
      "Cevizli sucuk yapımı sabır ve ustalık gerektiren kadim bir sanattır. Önce taze cevizler özenle seçilir ve kalın bir ipliğe tek tek dizilir. Ardından taze dut suyu, büyük bakır kazanlarda saatlerce kaynatılarak koyu bir kıvam elde edilir. İpliğe dizili cevizler bu sıcak pekmeze tekrar tekrar daldırılır; her daldırmadan sonra kuruması beklenir. Bu işlem 8-10 kez tekrarlanarak kalın, çiğnenebilir bir katman oluşturulur. Son olarak sucuklar serin, havadar bir yerde birkaç gün asılarak kurutulur. Sonuç: rafine şeker kullanılmadan, sadece sabır, ateş ve meyvenin saf özüyle hazırlanmış eşsiz bir lezzet.",
  },
  {
    name: "Üzüm Pestili",
    slug: "uzum-pestili",
    subtitle: "Grape Fruit Leather",
    price: "₺240",
    image: "/images/uzumpestil.png",
    badge: null,
    description:
      "Taze üzüm suyunun kaynatılıp ince tabakalar halinde güneşte kurutulmasıyla elde edilen doğal meyve deri.",
    story:
      "Üzüm pestili, Anadolu'nun en eski doğal atıştırmalıklarından biridir. Sonbahar hasadında toplanan taze üzümler sıkılır ve suyu büyük kazanlarda yavaş ateşte kaynatılır. Kıvam koyu ve yapışkan bir hal alınca, temiz bez veya tahta kalıplara ince bir tabaka halinde yayılır. Güneşin altında birkaç gün kurutulduktan sonra, ince, yarı saydam, doğal olarak tatlı bir meyve deri elde edilir. Hiçbir katkı maddesi kullanılmaz — sadece üzüm, güneş ve zaman.",
  },
  {
    name: "Saf Beyaz Dut Pekmezi",
    slug: "dut-pekmezi",
    subtitle: "Pure Mulberry Molasses",
    price: "₺380",
    image: "/images/dutpekmez.png",
    badge: null,
    description:
      "Beyaz dutların saatlerce kaynatılmasıyla elde edilen koyu, doğal tatlandırıcı. Rafine şekere en sağlıklı alternatif.",
    story:
      "Dut pekmezi yapımı yüzyıllardır değişmeyen bir süreçtir. Yaz aylarında olgunlaşan beyaz dutlar, sabahın erken saatlerinde toplanır. Toplanan dutlar büyük bakır kazanlara konulur ve odun ateşinde yavaşça kaynatılmaya başlanır. Saatlerce süren bu kaynatma işlemi sırasında dut suyu yoğunlaşır ve koyu, pekmez kıvamına ulaşır. Süzme işleminden sonra cam kavanozlara doldurulur. Sonuç, doğal şekeriyle kahvaltı sofralarının vazgeçilmezi olan saf bir lezzettir.",
  },
  {
    name: "Dut Pestili",
    slug: "dut-pestili",
    subtitle: "Mulberry Fruit Leather",
    price: "₺240",
    image: "/images/product-pestil.png",
    badge: null,
    description:
      "Beyaz dut suyunun ince tabakalar halinde kurutulmasıyla hazırlanan geleneksel meyve pestili.",
    story:
      "Dut pestili, dut pekmezinin bir adım ötesidir. Kaynamış dut suyu, düz mermer veya tahta yüzeylere milimetrik incelikte yayılır. Anadolu güneşi altında günlerce kurutulan bu ince tabakalar, daha sonra rulo halinde sarılır. Her bir rulo, dutun tüm besin değerini ve doğal tatlılığını muhafaza eder. Kışın enerji kaynağı olarak tüketilen bu geleneksel atıştırmalık, çocukların da en sevdiği doğal şekerlemedir.",
  },
  {
    name: "Gün Kurusu Kayısı",
    slug: "gun-kurusu-kayisi",
    subtitle: "Sun-Dried Apricots",
    price: "₺320",
    image: "/images/gunesin-bereket-kayisi.png",
    badge: "FRESH HARVEST",
    description:
      "Malatya'nın güneşinde doğal olarak kurutulan kayısılar. Kükürt işlemi görmemiş, koyu renkli, yoğun aromalı.",
    story:
      "Malatya, dünyanın kayısı başkentidir ve gün kurusu kayısı bu mirasın en saf halidir. Yaz ortasında tam olgunlaşmış kayısılar elle toplanır ve çekirdekleri çıkarılır. Ardından geleneksel kilimlerin üzerine serilerek Anadolu güneşi altında doğal yollarla kurutulur. Kükürt işlemi görmediği için rengi turuncu değil, koyu kahverengidir — ancak aroması çok daha yoğun ve doğaldır. Her bir kayısı, Malatya ovasının bereketini ve binlerce yıllık geleneğin özünü taşır.",
  },
  {
    name: "Üzüm Pekmezi",
    slug: "uzum-pekmezi",
    subtitle: "Grape Molasses",
    price: "₺360",
    image: "/images/uzumpekmez.png",
    badge: null,
    description:
      "Taze üzümlerin uzun süre kaynatılmasıyla elde edilen koyu, şurup kıvamında doğal tatlandırıcı.",
    story:
      "Üzüm pekmezi, Anadolu mutfağının temel taşlarından biridir. Sonbahar bağ bozumu sırasında toplanan üzümler ezilir ve suyu çıkarılır. Bu taze üzüm suyu, büyük bakır kazanlarda saatlerce kaynatılır. Kaynatma sırasında özel bir toprak olan pekmez toprağı eklenerek doğal bir berraklaştırma işlemi yapılır. Sonuç, koyu, parlak ve yoğun aromalı bir pekmezdir. Kahvaltıda tahin ile birlikte, tatlılarda veya doğal tatlandırıcı olarak kullanılır.",
  },
  {
    name: "Premium Badem",
    slug: "premium-badem",
    subtitle: "Anatolian Almonds",
    price: "₺520",
    image: "/images/badem.png",
    badge: null,
    description:
      "Anadolu topraklarında yetişen, el ile toplanan premium kalite bademler. Çiğ veya kavrulmuş olarak tüketilebilir.",
    story:
      "Anadolu'nun verimli topraklarında yetişen badem ağaçları, her yıl ilkbaharın müjdecisi olarak çiçek açar. Yaz sonunda olgunlaşan bademler tek tek elle toplanır ve yeşil dış kabukları soyulur. Ardından güneşte kurutulur ve sert kabukları kırılarak içindeki değerli çekirdek çıkarılır. Her badem, protein, sağlıklı yağlar ve mineraller bakımından zengin bir besin kaynağıdır. İster çiğ ister kavrulmuş, her haliyle mükemmel bir atıştırmalıktır.",
  },
  {
    name: "Taş Kırma Ceviz",
    slug: "tas-kirma-ceviz",
    subtitle: "Stone-Cracked Walnuts",
    price: "₺280",
    image: "/images/ceviz.png",
    badge: null,
    description:
      "Geleneksel taş kırma yöntemiyle kırılan, tam taneli Anadolu cevizleri. Doğal ve işlenmemiş.",
    story:
      "Taş kırma ceviz, endüstriyel kırma yöntemlerinden farklı olarak, cevizlerin geleneksel taş aletlerle tek tek kırılmasıyla elde edilir. Bu yöntem sayesinde ceviz içleri bütün halinde kalır ve acılaşmaz. Sonbahar aylarında ceviz ağaçlarından toplanan meyveler, önce dış kabuklarından arındırılır, ardından kurutulur. Kış aylarında aile fertleri bir araya gelerek cevizleri taşlarla dikkatli bir şekilde kırar. Bu sabırlı süreç, cevizin tüm aromasını ve besin değerini korur.",
  },
  {
    name: "Kuru Üzüm",
    slug: "kuru-uzum",
    subtitle: "Sun-Dried Grapes",
    price: "₺180",
    image: "/images/kuruuzum.png",
    badge: null,
    description:
      "Ege bağlarından toplanan üzümlerin güneşte doğal yollarla kurutulmasıyla elde edilen kuru üzüm.",
    story:
      "Ege'nin bereketli bağlarından toplanan üzümler, hasattan sonra temiz bez veya tahta sergilere dizilir. Anadolu'nun sıcak güneşi altında günlerce bekletilir. Bu doğal kurutma süreci, üzümün şekerini yoğunlaştırırken vitamin ve mineral içeriğini korur. Hiçbir kimyasal koruyucu veya yapay işlem uygulanmaz. Sonuç, doğal olarak tatlı, besleyici ve uzun ömürlü bir kuru meyvedir.",
  },
  {
    name: "Kuru Dut",
    slug: "kuru-dut",
    subtitle: "Dried Mulberries",
    price: "₺200",
    image: "/images/kurudut.png",
    badge: null,
    description:
      "Beyaz dutların güneşte kurutulmasıyla elde edilen doğal, şekersiz atıştırmalık. Enerji deposu.",
    story:
      "Kuru dut, Anadolu'nun en eski kış hazırlıklarından biridir. Yaz aylarında olgunlaşan beyaz dutlar, ağaçların altına serilen temiz bezlerin üzerine silkelenerek toplanır. Toplanan dutlar temizlendikten sonra güneşte kurutulmak üzere geniş alanlara serilir. Birkaç gün süren kurutma işlemi sonunda, dutlar doğal şekerleriyle kristalleşir ve uzun süre bozulmadan saklanabilir hale gelir. Kışın çay yanında veya kahvaltıda tüketilen kuru dut, doğal enerji kaynağıdır.",
  },
  {
    name: "Kuru İncir",
    slug: "kuru-incir",
    subtitle: "Dried Figs",
    price: "₺350",
    image: "/images/incir.png",
    badge: null,
    description:
      "Aydın'ın verimli ovalarında yetişen incirlerin güneşte kurutulmasıyla elde edilen, bal kıvamında tatlılığa sahip kuru incir.",
    story:
      "Aydın inciri, dünyaca ünlü eşsiz lezzetiyle bilinir. Ağustos ve Eylül aylarında olgunlaşan incirler, sabahın ilk ışıklarıyla toplanır. Toplanan incirler, geleneksel hasır sergilerin üzerine dizilerek Ege güneşi altında kurutulur. Kurutma sürecinde incirin doğal şekeri yoğunlaşır ve ballı bir tat kazanır. İnce kabuğunun altında yumuşacık, bal kıvamında bir iç barındıran kuru incir, hem sofraların hem de tatlıların vazgeçilmezidir. Kalsiyum, demir ve lif bakımından zengin olan bu doğal hazine, sağlıklı beslenmenin de temel taşlarından biridir.",
  },
];
