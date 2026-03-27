export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  publishedAt: string;
  readTime: string;
  category: 'nega' | 'zaščita' | 'custom' | 'mtb';
  keywords: string[];
  content: string[];
}

export const blogArticles: BlogArticle[] = [
  {
    slug: 'kako-zascititi-okvir-mtb-kolesa-v-2026',
    title: 'Kako zaščititi okvir MTB kolesa v 2026',
    excerpt: 'Praktičen vodič za riderje, ki želijo ohraniti premium finish okvirja skozi celo sezono.',
    cover: 'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-03-10',
    readTime: '6 min',
    category: 'zaščita',
    keywords: ['zaščitna folija za kolo', 'mtb zaščita okvirja', 'bike wrap Slovenija'],
    content: [
      'Najbolj obremenjene cone okvirja so spodnja cev, chainstay in območje okoli gonilke. Začni tam in ne čakaj na prve praske.',
      'Premium wrap s TPU slojem zmanjša mikro poškodbe in ohrani resale value. Pravilna priprava površine je ključna za clean rezultat.',
      'Če želiš najboljši izgled, kombiniraj prozorno zaščito z vizualnimi custom detajli, ki se ujemajo z barvo bike builda.'
    ]
  },
  {
    slug: 'mat-ali-glossy-wrap-kaj-izbrati',
    title: 'Mat ali glossy wrap: kaj izbrati?',
    excerpt: 'Primerjava obeh finišev glede vzdrževanja, videza in trail uporabe.',
    cover: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-03-08',
    readTime: '4 min',
    category: 'custom',
    keywords: ['mat wrap', 'glossy wrap', 'custom bike wrap'],
    content: [
      'Mat finish deluje tehnično in skriva manjše sledi vožnje. Zelo dobra izbira za enduro in trail riderje.',
      'Glossy finish poudari barve in linije okvirja, zato je odlična izbira, ko želiš “showroom” efekt.',
      'Če si neodločen, kombiniraj: glavni paneli mat, logo akcenti glossy.'
    ]
  },
  {
    slug: 'koliko-casa-zdrzi-zascitni-wrap',
    title: 'Koliko časa zdrži zaščitni wrap?',
    excerpt: 'Življenjska doba je odvisna od materiala, aplikacije in načina vožnje.',
    cover: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-03-06',
    readTime: '5 min',
    category: 'zaščita',
    keywords: ['durability wrap', 'uv odporna folija', 'zaščita kolesa'],
    content: [
      'Kvaliteten wrap zdrži več sezon, če je pravilno nameščen in redno čiščen z nežnimi sredstvi.',
      'Največji sovražnik je agresivna kemija in visokotlačno pranje od blizu. Ohrani razdaljo in uporablja pH-nevtralna čistila.',
      'Pri WHB je material UV in weather resistant, zato ostane videz stabilen tudi skozi poletje in deževne mesece.'
    ]
  },
  {
    slug: 'vse-o-wrapih-za-full-face-celade',
    title: 'Vse o wrapih za full-face čelade',
    excerpt: 'Kako izbrati pravi dizajn in fit za DH ali bikepark čelado.',
    cover: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-03-04',
    readTime: '6 min',
    category: 'mtb',
    keywords: ['helmet wrap', 'full face helmet', 'custom čelada'],
    content: [
      'Pri full-face modelih je fit ključen zaradi več prezračevalnih odprtin in ostrih robov.',
      'Pred naročilom pripravi točen model čelade in leto proizvodnje. Tako je rezultat bolj natančen in estetsko čist.',
      'Custom wrap na čeladi je eden najbolj opaznih načinov, kako rider izrazi svoj stil.'
    ]
  },
  {
    slug: '7-napak-pri-samostojni-aplikaciji-wrapa',
    title: '7 napak pri samostojni aplikaciji wrapa',
    excerpt: 'Najpogostejše napake, zaradi katerih wrap ne izgleda premium.',
    cover: 'https://images.unsplash.com/photo-1518655048521-f130df041f66?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-03-01',
    readTime: '7 min',
    category: 'nega',
    keywords: ['aplikacija wrapa', 'kako nalepiti zaščitno folijo', 'mtb bike setup'],
    content: [
      'Napaka #1: slabo razmaščena površina. Če ostane prah ali mast, se robovi hitro dvignejo.',
      'Napaka #2: preveč toplote na enem mestu. Material lahko izgubi strukturo in se preveč raztegne.',
      'Napaka #3: hitenje. Premium rezultat zahteva čas in natančno poravnavo segmentov.'
    ]
  },
  {
    slug: 'zimska-nega-wrapa-za-kolo',
    title: 'Zimska nega wrapa za kolo',
    excerpt: 'Sol, blato in mraz: kako ohraniti wrap brez poškodb v zimskih mesecih.',
    cover: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-02-27',
    readTime: '5 min',
    category: 'nega',
    keywords: ['zimska nega kolesa', 'zaščita folije', 'mtb maintenance'],
    content: [
      'Po zimski vožnji wrap vedno speri z mlačno vodo in odstrani solne ostanke.',
      'Ne uporabljaj grobih gobic, saj lahko zmatirajo površino in poškodujejo zaščitni sloj.',
      'Sušenje z mehko mikrovlakensko krpo zmanjša možnost madežev in vodnega kamna.'
    ]
  },
  {
    slug: 'trail-vs-bikepark-kaksno-zascito-potrebujes',
    title: 'Trail vs Bikepark: kakšno zaščito potrebuješ?',
    excerpt: 'Različne vožnje zahtevajo različne cone zaščite na okvirju in čeladi.',
    cover: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-02-24',
    readTime: '5 min',
    category: 'zaščita',
    keywords: ['bikepark zaščita', 'trail mtb', 'okvir zaščita'],
    content: [
      'Trail riderji največkrat potrebujejo zaščito pred kamenčki in drgnjenjem kablov.',
      'Bikepark vožnja prinese več potencialnih udarcev, zato priporočamo širši protection kit.',
      'Najboljši setup je modularen: kritične cone + estetski paneli za personalizacijo.'
    ]
  },
  {
    slug: 'whb-custom-proces-od-ideje-do-wrapa',
    title: 'WHB custom proces: od ideje do wrapa',
    excerpt: 'Kako hitro gre custom naročilo in kaj potrebuje WHB od tebe.',
    cover: 'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-02-21',
    readTime: '4 min',
    category: 'custom',
    keywords: ['custom wrap Slovenija', 'whb naročilo', 'dizajn wrapa'],
    content: [
      'Pošlješ model opreme, barvno smer in referenco. To je dovolj za prvo skico.',
      'WHB pripravi predlog s fokusom na clean linije in precision fit.',
      'Po potrditvi gre wrap v izdelavo in dostavo, z jasnim časovnim okvirom.'
    ]
  },
  {
    slug: 'kako-izbrati-wrap-za-enduro-kolo',
    title: 'Kako izbrati wrap za enduro kolo',
    excerpt: 'Enduro pomeni več udarcev in večja obremenitev materiala. Izberi pametno.',
    cover: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-02-18',
    readTime: '5 min',
    category: 'zaščita',
    keywords: ['enduro wrap', 'mtb zaščita', 'frame protection'],
    content: [
      'Išči material, ki absorbira mikro udarce in se ne lušči na robovih.',
      'Dodaj zaščito na chainstay, kjer veriga najhitreje poškoduje finish.',
      'Vizualni wrap naj bo sekundaren, če pogosto voziš po ostrih kamnitih terenih.'
    ]
  },
  {
    slug: 'najboljse-barvne-kombinacije-za-celade',
    title: 'Najboljše barvne kombinacije za čelade',
    excerpt: 'Tri preverjene kombinacije, ki izgledajo premium in ostanejo opazne na trailu.',
    cover: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-02-15',
    readTime: '4 min',
    category: 'custom',
    keywords: ['barve za čelado', 'helmet design', 'custom helmet wrap'],
    content: [
      'Črna + grafitna + lime akcent je najbolj “technical premium” kombinacija za WHB stil.',
      'Bela osnova z ostrimi kontrastnimi linijami deluje čisto in tekmovalno.',
      'Pri močnih vzorcih ohrani 1–2 ključni barvi, da dizajn ne deluje preveč nasičen.'
    ]
  },
  {
    slug: 'ali-wrap-vpliva-na-garancijo-opreme',
    title: 'Ali wrap vpliva na garancijo opreme?',
    excerpt: 'Kaj preveriti pri proizvajalcu kolesa ali čelade pred aplikacijo.',
    cover: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-02-12',
    readTime: '5 min',
    category: 'zaščita',
    keywords: ['garancija kolesa', 'wrap in garancija', 'bike frame warranty'],
    content: [
      'Večina proizvajalcev dovoljuje zaščitne folije, če niso uporabljena agresivna lepila.',
      'Pred montažo preveri uradna navodila in zahteve glede čiščenja.',
      'WHB uporablja materiale, ki se ob pravilni odstranitvi ne lepijo trajno na lak.'
    ]
  },
  {
    slug: 'zakaj-mladi-riderji-izbirajo-custom-wrape',
    title: 'Zakaj mladi riderji izbirajo custom wrape',
    excerpt: 'Estetika, identiteta in zaščita v enem paketu.',
    cover: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-02-10',
    readTime: '4 min',
    category: 'mtb',
    keywords: ['mladi mtb riderji', 'custom bike look', 'slovenija mtb'],
    content: [
      'Mlajša MTB scena ceni opremo, ki ima osebni podpis in ni generična.',
      'Custom wrap omogoča, da bike build deluje enotno: okvir, čelada in jersey.',
      'Poleg izgleda wrap doda realno zaščito in podaljša življensko dobo finisha.'
    ]
  },
  {
    slug: 'hitra-dostava-wrapov-po-sloveniji-kako-deluje',
    title: 'Hitra dostava wrapov po Sloveniji: kako deluje',
    excerpt: 'Od oddaje naročila do paketa na tvojih vratih.',
    cover: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-02-07',
    readTime: '3 min',
    category: 'custom',
    keywords: ['dostava Slovenija', 'whb dostava', 'bike wrap shipping'],
    content: [
      'Za standardne produkte je obdelava hitra, običajno znotraj 24 ur.',
      'Custom naročila imajo jasno napoved časa izdelave pred potrditvijo plačila.',
      'Paketi so pripravljeni tako, da folija prispe ravna in pripravljena za aplikacijo.'
    ]
  },
  {
    slug: 'kako-cistit-wrap-brez-poskodb',
    title: 'Kako čistiti wrap brez poškodb',
    excerpt: '3 koraki za redno nego, ki ohrani premium videz.',
    cover: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-02-04',
    readTime: '5 min',
    category: 'nega',
    keywords: ['čiščenje wrapa', 'nega folije', 'bike detailing'],
    content: [
      'Najprej speri grobo umazanijo, šele nato dotikaj površino s krpo.',
      'Uporabi pH-nevtralni šampon brez agresivnih topil in voskov z abrazivi.',
      'Po pranju zaščiti wrap s sprejem, ki je varen za TPU/PVC materiale.'
    ]
  },
  {
    slug: 'custom-wrap-in-resale-value-kolesa',
    title: 'Custom wrap in resale value kolesa',
    excerpt: 'Ali personalizacija pomaga ali škodi pri preprodaji?',
    cover: 'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-02-02',
    readTime: '5 min',
    category: 'custom',
    keywords: ['resale value bike', 'custom wrap', 'zaščita okvirja'],
    content: [
      'Največji plus pri preprodaji je ohranjen originalni lak pod zaščito.',
      'Nevtralni dizajni imajo širšo privlačnost, ultra personalizirani pa manjšo ciljno skupino.',
      'Če planiraš prodajo v 1–2 letih, razmisli o bolj minimalističnem custom izgledu.'
    ]
  },
  {
    slug: 'mtb-jersey-kako-ga-uskladiti-z-wrapom',
    title: 'MTB jersey: kako ga uskladiti z wrapom',
    excerpt: 'Vizualna usklajenost bike builda brez pretiravanja.',
    cover: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-01-30',
    readTime: '4 min',
    category: 'mtb',
    keywords: ['mtb jersey style', 'bike build colors', 'whb apparel'],
    content: [
      'Izberi en glavni akcent in ga ponovi na čeladi, dresu in okvirju.',
      'Če je bike vizualno močan, naj bo jersey bolj clean.',
      'Tehnične barve (črna, grafit, bela) ostanejo dolgoročno najbolj nosljive.'
    ]
  },
  {
    slug: 'top-5-con-okvirja-ki-jih-moras-zascititi',
    title: 'Top 5 con okvirja, ki jih moraš zaščititi',
    excerpt: 'Prioritetni deli okvirja za vsak MTB setup.',
    cover: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-01-28',
    readTime: '5 min',
    category: 'zaščita',
    keywords: ['frame protection zones', 'mtb frame care', 'bike protection kit'],
    content: [
      '1) Spodnja cev, 2) chainstay, 3) seatstay, 4) glava okvirja, 5) kabelske kontaktne točke.',
      'Za vsako cono uporabi material primerne debeline – ni nujno vse enako debelo.',
      'Dobro planiran kit je lažji za montažo in vizualno bolj čist.'
    ]
  },
  {
    slug: 'koliko-stane-kakovosten-bike-wrap-v-sloveniji',
    title: 'Koliko stane kakovosten bike wrap v Sloveniji?',
    excerpt: 'Cenovni razpon in kaj dejansko plačaš pri premium izvedbi.',
    cover: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-01-25',
    readTime: '4 min',
    category: 'custom',
    keywords: ['cena bike wrap', 'premium wrap Slovenija', 'koliko stane wrap'],
    content: [
      'Cena je odvisna od kompleksnosti izreza, materiala in personalizacije dizajna.',
      'Najcenejše folije pogosto hitro porumenijo ali se dvigujejo na robovih.',
      'Premium wrap je investicija v izgled, zaščito in dolgoročno vrednost opreme.'
    ]
  },
  {
    slug: 'kako-pripraviti-kolo-pred-montazo-wrapa',
    title: 'Kako pripraviti kolo pred montažo wrapa',
    excerpt: 'Priprava, ki zmanjša napake in pospeši aplikacijo.',
    cover: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-01-22',
    readTime: '6 min',
    category: 'nega',
    keywords: ['priprava kolesa', 'montaža wrapa', 'bike prep'],
    content: [
      'Temeljito operi okvir in odstrani mast, voske ter silikon.',
      'Odstrani drobne dodatke, ki motijo natančno poravnavo panelov.',
      'Delaj v suhem prostoru brez vetra in prašnih delcev.'
    ]
  },
  {
    slug: 'najboljsi-wrap-za-e-mtb',
    title: 'Najboljši wrap za e-MTB',
    excerpt: 'E-MTB ima specifične točke obrabe. Tukaj je optimalen setup.',
    cover: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-01-19',
    readTime: '5 min',
    category: 'zaščita',
    keywords: ['e-mtb wrap', 'zaščita e-kolesa', 'frame guard emtb'],
    content: [
      'Zaradi višje mase e-MTB je zaščita spodnje cevi in okoli motorja še pomembnejša.',
      'Debelejši transparentni sloj pomaga pri pogostih udarcih kamenčkov.',
      'Kombiniraj zaščito z diskretnimi custom elementi za premium izgled.'
    ]
  },
  {
    slug: 'ali-lahko-wrap-namestim-sam-doma',
    title: 'Ali lahko wrap namestim sam doma?',
    excerpt: 'Da, a samo če imaš pravo orodje in dovolj časa.',
    cover: 'https://images.unsplash.com/photo-1518655048521-f130df041f66?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-01-17',
    readTime: '4 min',
    category: 'nega',
    keywords: ['DIY wrap', 'samostojna montaža folije', 'bike protection doma'],
    content: [
      'Za začetek potrebuješ mehko raklo, razmaščevalec in suho delovno površino.',
      'Če prvič delaš wrap, začni z manj kompleksnimi paneli.',
      'Pri kompleksnih oblikah je profesionalna montaža pogosto cenejša kot popravljanje napak.'
    ]
  },
  {
    slug: 'whb-vs-generic-folije-glavne-razlike',
    title: 'WHB vs generične folije: glavne razlike',
    excerpt: 'Kaj pomeni premium material v praksi na trailu.',
    cover: 'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-01-15',
    readTime: '5 min',
    category: 'zaščita',
    keywords: ['premium wrap', 'generična zaščitna folija', 'whb kvaliteta'],
    content: [
      'Razlika je v debelini, elastičnosti in odpornosti na UV degradacijo.',
      'Generične folije pogosto nimajo natančnega izreza in zahtevajo veliko prilagajanja.',
      'WHB fokus je precision fit + high-end finish brez “DIY” videza.'
    ]
  },
  {
    slug: 'kako-izbrati-dizajn-ki-ne-bo-out-v-enem-letu',
    title: 'Kako izbrati dizajn, ki ne bo out v enem letu',
    excerpt: 'Brezčasne smernice za custom wrap in čelado.',
    cover: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-01-12',
    readTime: '4 min',
    category: 'custom',
    keywords: ['brezčasen dizajn', 'custom wrap trendi', 'mtb vizualni slog'],
    content: [
      'Uporabi nevtralno osnovo in en močan akcent.',
      'Izogibaj se preveč drobnim grafikam, ki se na razdalji izgubijo.',
      'Dizajn naj sledi obliki opreme, ne obratno.'
    ]
  },
  {
    slug: 'faq-o-wrapih-za-zacetnike',
    title: 'FAQ o wrapih za začetnike',
    excerpt: 'Vse, kar začetnik potrebuje pred prvim naročilom.',
    cover: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-01-09',
    readTime: '5 min',
    category: 'mtb',
    keywords: ['wrap za začetnike', 'kako deluje wrap', 'mtb faq'],
    content: [
      'Ali je težko? S pravilnim kitom in navodili je proces precej enostaven.',
      'Ali zaščiti pred večjimi padci? Predvsem pred obrabo in mikro udarci, ne pred strukturnimi poškodbami.',
      'Kje začeti? Pri najpogosteje izpostavljenih delih in kakovostnem materialu.'
    ]
  },
  {
    slug: 'prednosti-custom-wrapa-za-tekmovalce',
    title: 'Prednosti custom wrapa za tekmovalce',
    excerpt: 'Prepoznavnost ekipe in boljša zaščita opreme na tekmah.',
    cover: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-01-06',
    readTime: '4 min',
    category: 'mtb',
    keywords: ['tekmovalni mtb', 'custom team design', 'race bike wrap'],
    content: [
      'Custom wrap pomaga pri vizualni identiteti ekipe in osebni prepoznavnosti riderja.',
      'Na tekmah je oprema pogosto pod pritiskom, zato je zaščita še bolj smiselna.',
      'Sponzorski elementi se lahko vključijo subtilno in estetsko.'
    ]
  },
  {
    slug: 'kako-podaljsati-zivljenjsko-dobo-celade',
    title: 'Kako podaljšati življenjsko dobo čelade',
    excerpt: 'Nega, pravilno shranjevanje in zaščita površine.',
    cover: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2026-01-03',
    readTime: '5 min',
    category: 'nega',
    keywords: ['nega čelade', 'helmet care', 'zaščita čelade'],
    content: [
      'Čelado vedno suši naravno in jo hrani stran od direktnega sonca.',
      'Ne uporabljaj topil ali agresivnih čistil na zunanji lupini.',
      'Wrap pomaga ohraniti površino čisto in vizualno svežo dlje časa.'
    ]
  },
  {
    slug: 'najboljse-kljucne-besede-za-bike-wrap-slovenija',
    title: 'Najboljše ključne besede za “bike wrap Slovenija”',
    excerpt: 'Mini SEO vodič za vse, ki gradijo bike lifestyle brand.',
    cover: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2025-12-30',
    readTime: '6 min',
    category: 'custom',
    keywords: ['bike wrap slovenija', 'seo mtb trgovina', 'lokalni seo'],
    content: [
      'Dolge ključne fraze imajo višjo namero nakupa in manj konkurence.',
      'Vsaka kategorija naj cilja 1 primarno in 2 sekundarni frazi.',
      'Naslovi člankov naj rešujejo realna vprašanja riderjev, ne samo prodajne besede.'
    ]
  },
  {
    slug: 'vodic-za-izbiro-zascite-za-carbon-okvir',
    title: 'Vodič za izbiro zaščite za carbon okvir',
    excerpt: 'Carbon okvirji zahtevajo še več pozornosti pri zaščiti in montaži.',
    cover: 'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2025-12-26',
    readTime: '5 min',
    category: 'zaščita',
    keywords: ['carbon frame protection', 'zaščita karbonskega okvirja', 'mtb carbon care'],
    content: [
      'Na carbonu je pomembna pravilna priprava, da se lepilo enakomerno prime.',
      'Uporabi zaščito z dovolj elastičnosti za kompleksne krivine okvirja.',
      'Ne varčuj na kritičnih mestih, kjer je stik s kamenčki najpogostejši.'
    ]
  },
  {
    slug: 'zakaj-je-precision-fit-tako-pomemben',
    title: 'Zakaj je precision fit tako pomemben',
    excerpt: 'Natančen izrez je razlika med premium in povprečnim rezultatom.',
    cover: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2025-12-22',
    readTime: '4 min',
    category: 'zaščita',
    keywords: ['precision fit wrap', 'natančen izrez', 'premium finish'],
    content: [
      'Precision fit skrajša čas montaže in zmanjša možnost napačne poravnave.',
      'Robovi so čistejši, rezultat pa deluje kot del originalnega dizajna.',
      'Za riderje, ki cenijo detajle, je to ključna lastnost wrap sistema.'
    ]
  },
  {
    slug: 'kako-pripraviti-fotke-za-custom-narocilo',
    title: 'Kako pripraviti fotke za custom naročilo',
    excerpt: 'S pravimi fotografijami WHB hitreje pripravi natančen predlog.',
    cover: 'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2025-12-18',
    readTime: '4 min',
    category: 'custom',
    keywords: ['custom naročilo wrap', 'fotografija okvirja', 'design reference'],
    content: [
      'Fotografiraj opremo pri dnevni svetlobi iz leve, desne in 3/4 perspektive.',
      'Dodaj sliko detajlov, kjer želiš poseben vzorec ali logotip.',
      'Več jasnih informacij pomeni hitrejši in natančnejši custom proces.'
    ]
  },
  {
    slug: 'mtb-trendi-2026-barve-grafike-in-finishi',
    title: 'MTB trendi 2026: barve, grafike in finiši',
    excerpt: 'Kaj se nosi v bike parkih in trail skupnosti letos.',
    cover: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2025-12-14',
    readTime: '5 min',
    category: 'mtb',
    keywords: ['mtb trendi 2026', 'bike style', 'helmet design trends'],
    content: [
      'Dominirajo temne osnove z enim neon akcentom in čistimi geometrijskimi linijami.',
      'Mat materiali ostajajo favorit zaradi tehničnega, “factory” videza.',
      'Personalizacija je bolj subtilna kot v preteklih sezonah, a bolj premišljena.'
    ]
  },
  {
    slug: 'kako-povezati-wrap-z-instagram-vsebino',
    title: 'Kako povezati wrap z Instagram vsebino',
    excerpt: 'Praktični nasveti za riderje in male bike brande.',
    cover: 'https://images.unsplash.com/photo-1518655048521-f130df041f66?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2025-12-10',
    readTime: '6 min',
    category: 'custom',
    keywords: ['instagram mtb', 'bike content', 'brandiranje riderja'],
    content: [
      'Snemaj enake kadre pred in po wrapu, da poudariš razliko.',
      'V objavah uporabi geotag in lokalne hashtag-e za slovensko MTB skupnost.',
      'Konsistentna vizualna identiteta izboljša prepoznavnost profila.'
    ]
  },
  {
    slug: 'osnove-tehnicnega-seo-za-male-webshope',
    title: 'Osnove tehničnega SEO za male webshope',
    excerpt: 'Hitri temelji, ki jih mora imeti vsak e-commerce MVP.',
    cover: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2025-12-06',
    readTime: '7 min',
    category: 'custom',
    keywords: ['tehnični seo', 'ecommerce seo', 'nextjs seo'],
    content: [
      'Uredi canonical, sitemap, robots in dosledno heading strukturo.',
      'Na produktnih straneh dodaj schema in opis, ki odgovarja na vprašanja kupcev.',
      'Hitrost strani in mobilna UX sta neposredno povezana z organskim prometom.'
    ]
  },
  {
    slug: 'kako-hitro-do-prve-prodaje-preko-organskega-prometa',
    title: 'Kako hitro do prve prodaje preko organskega prometa',
    excerpt: 'MVP SEO plan za prvih 90 dni WHB rasti.',
    cover: 'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=1400&q=80',
    publishedAt: '2025-12-02',
    readTime: '8 min',
    category: 'custom',
    keywords: ['organski promet', 'seo plan 90 dni', 'prva prodaja webshop'],
    content: [
      'Začni z kategorijami, produkti in 2 člankoma na mesec, ki ciljata visoko namero.',
      'Vsak članek naj povezuje na relevanten produkt in custom order stran.',
      'Merjenje dogodkov (add to cart, checkout) poveže SEO s konverzijami.'
    ]
  }
];

export const getArticleBySlug = (slug: string) => blogArticles.find((article) => article.slug === slug);
