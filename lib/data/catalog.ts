import { Category, Product } from '@/lib/types';

export const categories: Category[] = [
  {
    slug: 'bike-wraps',
    name: 'Wrapi za kolesa',
    intro: 'Premium vizualni wrapi za okvirje, pripravljeni za trail uporabo in unikatni videz.'
  },
  {
    slug: 'helmet-wraps',
    name: 'Wrapi za čelade',
    intro: 'Prva slovenska linija custom wrapov za čelade z natančnim prileganjem.'
  },
  {
    slug: 'protection-wraps',
    name: 'Zaščitni wrapi',
    intro: 'UV in vremensko odporna zaščita za riderje, ki želijo top finish in dolgoročno zaščito.'
  },
  {
    slug: 'mtb-jersey',
    name: 'MTB jersey',
    intro: 'Omejena dodatna kolekcija dresov, ki se vizualno ujema z WHB stilom.'
  }
];

export const products: Product[] = [
  {
    id: 'whb-bw-01',
    handle: 'stealth-frame-wrap',
    title: 'Stealth Frame Wrap',
    category: 'bike-wraps',
    priceEUR: 119,
    description: 'Minimalističen mat črn wrap za MTB okvir, narejen za premium OEM look.',
    features: ['Natančen izrez za moderne okvirje', 'Odporen na UV in dež', 'Brez ostankov lepila pri odstranitvi'],
    materials: 'Premium poliuretanska folija z zaščitnim topcoat slojem.',
    fitInfo: 'Kompatibilno z večino trail/enduro okvirjev 2021+.',
    shippingInfo: 'Pošiljanje v Sloveniji 1–3 delovne dni.',
    images: [
      { src: 'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=1400&q=80', alt: 'MTB kolo v studijski svetlobi z mat črnim okvirjem' },
      { src: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1400&q=80', alt: 'Detajl okvirja gorskega kolesa' }
    ],
    tags: ['custom', 'trail', 'premium'],
    stockStatus: 'in_stock'
  },
  {
    id: 'whb-hw-01',
    handle: 'race-helmet-wrap',
    title: 'Race Helmet Wrap',
    category: 'helmet-wraps',
    priceEUR: 89,
    description: 'Performance wrap za full-face ali open-face čelade z ostrim, tehničnim izgledom.',
    features: ['Precision fit segmenti', 'Scratch guard površina', 'Vizualna personalizacija'],
    materials: 'Večplastna folija za čelade z micro-air kanalčki.',
    fitInfo: 'Navedi model čelade ob naročilu za najboljše prileganje.',
    shippingInfo: 'Pošiljanje v Sloveniji 1–3 delovne dni.',
    images: [
      { src: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1400&q=80', alt: 'MTB čelada na temnem ozadju' },
      { src: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1400&q=80', alt: 'Rider z zaščitno čelado na trailu' }
    ],
    tags: ['helmet', 'custom'],
    stockStatus: 'in_stock'
  },
  {
    id: 'whb-pw-01',
    handle: 'impact-protection-kit',
    title: 'Impact Protection Kit',
    category: 'protection-wraps',
    priceEUR: 69,
    description: 'Prozorna zaščita za ključne cone okvirja in čelade, skoraj nevidna in učinkovita.',
    features: ['Absorbira mikro udarce', 'Visok sijaj ali mat opcija', 'Dolga življenjska doba'],
    materials: 'Transparentni TPU z zaščito proti porumenelosti.',
    fitInfo: 'Univerzalni set + opcija custom paketa.',
    shippingInfo: 'Pošiljanje v Sloveniji 1–3 delovne dni.',
    images: [
      { src: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1400&q=80', alt: 'Detajl zaščitne folije na okvirju kolesa' },
      { src: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=80', alt: 'Gorsko kolo pripravljeno na vožnjo' }
    ],
    tags: ['protection', 'uv'],
    stockStatus: 'in_stock'
  },
  {
    id: 'whb-j-01',
    handle: 'whb-mtb-jersey-black',
    title: 'WHB MTB Jersey Black',
    category: 'mtb-jersey',
    priceEUR: 54,
    description: 'Lahkoten dres za trail vožnje, dizajnersko usklajen z WHB wrap kolekcijo.',
    features: ['Hitro sušenje', 'Raztegljiv fit', 'Subtilen WHB branding'],
    materials: 'Dihajoč poliester z anti-odor obdelavo.',
    fitInfo: 'Na voljo velikosti XS–L.',
    shippingInfo: 'Pošiljanje v Sloveniji 1–3 delovne dni.',
    images: [
      { src: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1400&q=80', alt: 'Kolesarski dres v urbanem okolju' },
      { src: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1400&q=80', alt: 'Rider v MTB dresu med vožnjo' }
    ],
    tags: ['jersey'],
    stockStatus: 'preorder'
  }
];

export const getProductByHandle = (handle: string) => products.find((product) => product.handle === handle);
export const getProductsByCategory = (category: string) => products.filter((product) => product.category === category);
