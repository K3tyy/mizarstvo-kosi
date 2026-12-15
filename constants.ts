
import { ChefHat, Archive, DoorOpen, Table, AppWindow, Layers } from 'lucide-react';
import { ServiceItem, ProcessStep, ProjectImage } from './types';

export const BUSINESS_NAME = 'MK Mizarstvo Kristjan Kosi d.o.o.';

export const CONTACTS = [
  { name: 'Kristjan Kosi', phone: '051 626 066', tel: '+38651626066', email: 'kristjan.kosimk@gmail.com' },
  { name: 'Jože Kosi', phone: '031 286 999', tel: '+38631286999', email: 'kosi.joze@gmail.com' },
];

export const NAV_LINKS = [
  { name: 'Domov', href: 'domov' },
  { name: 'O nas', href: 'o-nas' },
  { name: 'Storitve', href: 'storitve' },
  { name: 'Galerija', href: 'galerija' },
  { name: 'Kontakt', href: 'kontakt' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'kuhinje',
    title: 'Kuhinje po meri',
    description: 'Kuhinja je srce doma, kjer se ustvarjajo spomini in nepozabni trenutki z najdražjimi.',
    fullDescription: 'Kuhinja je srce doma, kjer se ustvarjajo spomini in nepozabni trenutki z najdražjimi. Nudimo celovito rešitev – od 3D izrisa, natančne izdelave do montaže. Možne so vse vrste izvedb kuhinj iz najboljših materialov po izbiri stranke in z vrhunskim okovjem. Posebnost: materiali, na katerih se ne vidijo prstni odtisi (pulti brez vidnih sledi uporabe).',
    benefits: [
      '3D izris in strokovno svetovanje',
      'Garancija na okovje Blum',
      'Razne izvedbe kuhinjskih pultov (Kerrock, Compact, kamniti...)',
      'Popoln izkoristek kotov in predalov',
      'Materiali brez vidnih prstnih odtisov in odpornost na vlago'
    ],
    icon: ChefHat,
    image: 'slike/belakuhinja1.jpg'
  },
  {
    id: 'omare',
    title: 'Omare',
    description: 'Funkcionalne in estetske omare po meri z možnostjo izbire med vgradnimi omarami, klasičnimi omarami in skritimi prehodi.',
    fullDescription: 'Izdelujemo vse vrste omar po meri. Uporabnikom omogočamo popolno prilagoditev med klasičnimi omarami in vgradnimi omarami z dodatnimi možnostmi ter funkcijami po želji stranke. Zunanjost in notranjost omare si stranka prilagodi sama: izbere videz in materiale, v notranjosti pa fiksne ali izvlečne obešalnike za oblačila ter število polic in predalov.',
    subcategories: [
      {
        id: 'vgradne',
        title: 'Vgradne omare',
        description: 'Pozabite na neizkoriščene kote in prah na vrhu omar. Naše vgradne omare so prilagojene vašemu prostoru do milimetra natančno. Idealne so za spalnice, hodnike, mansarde (poševnine) in garderobne sobe. Možnost vgradnje skritih prehodov (omare kot prehod / omare kot vrata).',
        benefits: [
          '100% izkoristek prostora (od tal do stropa)',
          'Tiho in mehko zapiranje vrat in predalov',
          'Prilagojene rešitve za vsak prostor'
        ]
      },
      {
        id: 'klasicne',
        title: 'Klasične omare',
        description: 'Prostostoječe garderobne in shranjevalne omare, prilagojene vašemu stilu bivanja. Poljubna razporeditev polic, predalov in obešalnikov ter izbira modernih ali klasičnih profilov.',
        benefits: [
          'Prilagodljiva notranja postavitev elementov',
          'Možnost poljubnega prestavljanja v prostoru',
          'Kakovostni naravni furnirji in trpežni dekorji'
        ]
      },
      {
        id: 'skriti-prehodi',
        title: 'Skriti prehodi (omara kot vrata)',
        description: 'Inovativna rešitev, kjer del omare deluje kot skrivni prehod ali prehodna vrata v utility, spalnico, shrambo ali garderobo – popolnoma zlite z linijo pohištva brez vidnih rež ali okovja.',
        benefits: [
          'Nevidna integracija prehoda v pohištveni niz',
          'Ojačano skrito nosilno okovje z mehkim zapiranjem',
          'Estetska čistost prostora brez odvečnih vratnih podbojev'
        ]
      }
    ],
    benefits: [
      '100% izkoristek prostora (od tal do stropa)',
      'Tiho in mehko zapiranje vrat in predalov',
      'Prilagojene rešitve za vsak prostor',
      'Notranjost po vaši izbiri: fiksni ali izvlečni obešalniki, police in predali',
      'Možnost vgradnje skritih prehodov (omara kot vrata)'
    ],
    icon: Archive,
    image: 'slike/ratanomara-bela.jpg'
  },
  {
    id: 'mize',
    title: 'Mize po meri',
    description: 'Jedilna miza je več kot le kos pohištva; je prostor, kjer se zbere družina.',
    fullDescription: 'Jedilna miza je več kot le kos pohištva; je prostor, kjer se zbere družina. V našem podjetju močno zagovarjamo mize iz masivnega lesa zaradi njihove trajnosti, topline in naravnega videza, hkrati pa se popolnoma prilagodimo individualnim željam in zahtevam stranke.',
    benefits: [
      'Izbran masiven les (hrast, oreh, jesen) ali dekorji lesnih plošč',
      'Unikatni naravni robovi ali čiste ravne linije',
      'Zaščita z vrhunskimi olji ali laki',
      'Masivna lesena ali prašno barvana kovinska podnožja'
    ],
    icon: Table,
    image: 'slike/Okroglamiza1.webp'
  },
  {
    id: 'okna',
    title: 'Okna',
    description: 'Visoko kakovostna lesena okna profilov 68 mm, 78 mm, 92 mm in več ter možnost nepovratnih eko subvencij.',
    fullDescription: 'Izdelujemo visoko kakovostna lesena okna profilov 68 mm, 78 mm, 92 mm in več. Nudimo različne izvedbe: klasična, škatlasta, drsne stene, polkna itd.. Vgrajujemo kakovostne premaze in vrhunsko okensko okovje.',
    specialNotice: {
      title: 'Eko subvencije (Eko sklad)',
      description: 'Ob nakupu lesenih oken ima vsaka stranka možnost prijave za eko subvencije (Eko sklad) in pridobitve nepovratnih finančnih sredstev.',
      badge: 'Eko sklad subvencija'
    },
    benefits: [
      'Hiša lažje »diha« z naravnim lesom',
      'Les daje topel in estetski videz (okna so »oči hiše«)',
      'Življenjska doba ob pravilni negi presega 50 let',
      'Možnost pridobitve nepovratnih finančnih sredstev Eko sklada'
    ],
    icon: AppWindow,
    image: 'slike/okna1.jpg'
  },
  {
    id: 'vrata',
    title: 'Vrata',
    description: 'Vhodna in notranja vrata po meri z visoko varnostjo, odlično izolativnostjo in modernimi poravnanimi linijami.',
    fullDescription: 'Izdelujemo vrhunska vhodna in notranja vrata po meri, prilagojena specifikam vašega prostora in arhitekturi objekta.',
    subcategories: [
      {
        id: 'vhodna-vrata',
        title: 'Vhodna vrata',
        description: 'Poudarek na visoki varnosti, zanesljivosti, dobri izolativnosti in estetiki. Izdelana iz skrbno izbranega lesa, z večtočkovnim varnostnim zaklepanjem ter odlično toplotno in zvočno zaščito.',
        benefits: [
          'Visoka varnost in protivlomna zanesljivost',
          'Vrhunska toplotna in zvočna izolativnost',
          'Unikatni modeli s kombinacijami stekla in estetskih profilov'
        ]
      },
      {
        id: 'notranja-vrata',
        title: 'Notranja vrata',
        description: 'Razne izvedbe notranjih vrat, vključno z vrati, poravnanimi z zidem (poravnana/skrita vrata z nevidnimi aluminijastimi podboji), z uporabo najboljšega okovja in materialov po želji stranke.',
        benefits: [
          'Vrata poravnana z zidem (nevidni skriti podboji)',
          'Magnetne ključavnice za neslišno zapiranje',
          'Skrita nastavljiva nasadila in vrhunska zvočna izolacija'
        ]
      }
    ],
    benefits: [
      'Možnost izbire med vhodnimi in notranjimi vrati',
      'Izvedba vrat poravnanih z zidem (skrita vrata)',
      'Visoka zvočna in toplotna izolativnost',
      'Kakovostno okovje in magnetne ključavnice'
    ],
    icon: DoorOpen,
    image: 'slike/vrata-kotna-bela.jpg'
  },
  {
    id: 'stopnice',
    title: 'Stopnice',
    description: 'Masivne lesene stopnice in obloge betona unikatnih oblik in estetske dovršenosti.',
    fullDescription: 'Stopnice so arhitekturni element, ki povezuje dom. Specializirani smo za oblačenje betonskih stopnic v masivni les ter izdelavo samonosnih lesenih konstrukcij unikatnih oblik in estetske dovršenosti. Poskrbimo za varnost z izdelavo ograj (les, inox, steklo) in po želji vgradimo LED osvetlitev v pohodne ploskve, kar poskrbi za prijetno vzdušje in zaokrožen ambient.',
    benefits: [
      'Oblačenje betonskih stopnic v masivni les',
      'Samonosne in lebdeče konstrukcije unikatnih oblik',
      'Integrirana diskretna LED osvetlitev v stopnicah',
      'Kombinacije z ograjami (les, steklo, inox) za estetsko dovršenost'
    ],
    icon: Layers,
    image: 'slike/stopnice3.jpg'
  },
  {
    id: 'oprema-stanovanj',
    title: 'Opremljanje celotnih objektov',
    description: 'S pohištvom in strokovno montažo lahko celostno opremimo vaše stanovanje ali hišo po vaših željah (od A do Ž).',
    fullDescription: 'S pohištvom in strokovno montažo lahko celostno opremimo vaše stanovanje ali hišo po vaših željah. To je najboljša odločitev, saj vam ni treba iskati več različnih izvajalcev – poskrbimo za vse na enem mestu (od A do Ž).',
    benefits: [
      'Vse na enem mestu (od A do Ž) pri enem zaupanja vrednem izvajalcu',
      'Brez usklajevanja več različnih obrtnikov in brez nepotrebnega stresa',
      'Popolna stilsko usklajena podoba celotnega bivalnega prostora',
      'Natančna izmera, 3D načrtovanje, lastna izdelava in strokovna montaža'
    ],
    icon: Layers,
    image: 'slike/topniska-delovni-koticek.jpg'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Pogovor',
    description: 'Osebno prisluhnemo vašim željam in vam svetujemo na podlagi dolgoletnih izkušenj.',
  },
  {
    number: '02',
    title: 'Izmera',
    description: 'Natančna izmera na objektu/prostoru, da bo vse stalo na svojem mestu.',
  },
  {
    number: '03',
    title: 'Načrtovanje',
    description: 'Priprava 3D izrisa, kjer vidite končni rezultat še pred začetkom izdelave, da si lahko prostor lažje predstavljate.',
  },
  {
    number: '04',
    title: 'Izdelava',
    description: 'V naši delavnici vsak kos lesa obdelamo z največjo skrbnostjo in natančnostjo s pomočjo sodobnih strojev.',
  },
  {
    number: '05',
    title: 'Montaža',
    description: 'Strokovna in čista montaža, po kateri za seboj pustimo le vrhunski izdelek in nasmeh.',
  },
];

export const GALLERY_IMAGES: ProjectImage[] = [
  // KUHINJE
  { id: 101, url: 'slike/topniska-kuhinja.jpg', title: 'Kuhinja po meri z osvetljenim regalom v orehovem dekorju', category: 'kuhinje', alsoIn: ['oprema-stanovanj'] },
  { id: 102, url: 'slike/topniska-kuhinja-pult.jpg', title: 'Kotna kuhinja brez ročajev z LED osvetlitvijo pulta', category: 'kuhinje' },
  { id: 49, url: 'slike/modrakuhinja.jpg', title: 'Modra kuhinja v klasičnem slogu z medeninastimi ročaji', category: 'kuhinje', alsoIn: ['oprema-stanovanj'] },
  { id: 50, url: 'slike/modrakuhinja-stedilnik.jpg', title: 'Kuhinjski niz s plinsko kuhalno ploščo in nišo za aparate', category: 'kuhinje', alsoIn: ['oprema-stanovanj'] },
  { id: 51, url: 'slike/modrakuhinja-visoke.jpg', title: 'Visoke kuhinjske omare z vgrajenim hladilnikom', category: 'kuhinje', alsoIn: ['oprema-stanovanj'] },
  { id: 1, url: 'slike/belakuhinja.jpg', title: 'Svetla moderna kuhinja', category: 'kuhinje' },
  { id: 2, url: 'slike/belakuhinja1.jpg', title: 'Kuhinja z otokom in vgradnimi aparati', category: 'kuhinje' },
  { id: 3, url: 'slike/sivakuhinja.jpg', title: 'Moderna siva kuhinja z Blum okovjem', category: 'kuhinje' },
  { id: 4, url: 'slike/sivakuhinja1.jpg', title: 'Kuhinjski ambient z LED razsvetljavo', category: 'kuhinje' },
  { id: 5, url: 'slike/sivakuhinja2.jpg', title: 'Funkcionalna kotna kuhinja po meri', category: 'kuhinje' },
  { id: 6, url: 'slike/sivakuhinja3.jpg', title: 'Detajli kuhinjskih front brez prstnih odtisov', category: 'kuhinje' },
  { id: 7, url: 'slike/sivakuhinjaglavna1.jpg', title: 'Izvedba kuhinje z jedilnim pultom', category: 'kuhinje' },
  { id: 8, url: 'slike/Temnakuhinja1.jpg', title: 'Elegantna temna kuhinja', category: 'kuhinje' },
  { id: 10, url: 'slike/Temnakuhinja3.jpg', title: 'Izkoristek predalov in kotov v kuhinji', category: 'kuhinje' },
  { id: 11, url: 'slike/belorjavakuhinja.jpg', title: 'Kombinacija toplega lesa in bele elegance', category: 'kuhinje' },

  // OMARE
  { id: 103, url: 'slike/topniska-tv-stena.jpg', title: 'Vgradna omarna stena z nišo za televizor', category: 'omare', subcategory: 'vgradne', alsoIn: ['oprema-stanovanj'] },
  { id: 104, url: 'slike/topniska-kabinet-omara.jpg', title: 'Vgradna omara od tal do stropa v kabinetu', category: 'omare', subcategory: 'vgradne' },
  { id: 105, url: 'slike/topniska-predsoba.jpg', title: 'Vgradna omara v predsobi s klopjo in LED osvetlitvijo', category: 'omare', subcategory: 'vgradne', alsoIn: ['oprema-stanovanj'] },
  { id: 106, url: 'slike/topniska-spalnica.jpg', title: 'Vgradna omara v spalnici', category: 'omare', subcategory: 'vgradne', alsoIn: ['oprema-stanovanj'] },
  { id: 52, url: 'slike/ratanomara-zaobljena.jpg', title: 'Zaobljena omara z ratanom v spalnici', category: 'omare', subcategory: 'klasicne', alsoIn: ['oprema-stanovanj'] },
  { id: 53, url: 'slike/ratanomara-hodnik.jpg', title: 'Vgradna omara na hodniku z ratan polnili', category: 'omare', subcategory: 'vgradne', alsoIn: ['oprema-stanovanj'] },
  { id: 54, url: 'slike/ratanomara-bela.jpg', title: 'Vgradna garderobna omara z ratan polnili', category: 'omare', subcategory: 'vgradne', alsoIn: ['oprema-stanovanj'] },
  { id: 55, url: 'slike/spalnica-vgradna.jpg', title: 'Vgradne omare okoli postelje z lokom in obloženo steno', category: 'omare', subcategory: 'vgradne' },
  { id: 56, url: 'slike/ratanomara-kopalnica.jpg', title: 'Vgradna omara za pralni stroj v kopalnici', category: 'omare', subcategory: 'vgradne', alsoIn: ['oprema-stanovanj'] },
  { id: 57, url: 'slike/stenska-obloga-omara.jpg', title: 'Vgradna omara v stenski oblogi z notranjim oknom', category: 'omare', subcategory: 'vgradne' },
  { id: 58, url: 'slike/Omarica1.jpeg', title: 'Shranjevalna omara iz masivnega lesa oreha s posebnimi ročaji in LED osvetlitvijo', category: 'omare', subcategory: 'klasicne' },
  { id: 12, url: 'slike/belaomara.jpg', title: 'Vgradna omara v stilu', category: 'omare', subcategory: 'vgradne' },
  { id: 16, url: 'slike/Rjavaomara1.jpg', title: 'Vgradna omara z drsnimi vrati v prostoru', category: 'omare', subcategory: 'vgradne' },
  { id: 17, url: 'slike/Rjavaomara2.jpg', title: 'Vgradna omara z drsnimi vrati, obešalnikom, predali in LED osvetlitvijo', category: 'omare', subcategory: 'vgradne' },  

  // MIZE
  { id: 107, url: 'slike/zunanja-miza-nadstresnica.jpg', title: 'Zunanja lesena miza s klopmi in nadstrešnico', category: 'mize' },
  { id: 22, url: 'slike/Okroglamiza1.webp', title: 'Masivna okrogla miza iz hrasta', category: 'mize' },
  { id: 24, url: 'slike/Okroglamiza3.jpeg', title: 'Miza po meri z zaščitnim oljnim premazom', category: 'mize' },
  { id: 25, url: 'slike/robmize.webp', title: 'Detajl obdelanega masivnega roba', category: 'mize' },

  // OKNA
  { id: 59, url: 'slike/notranje-okno.jpg', title: 'Notranje okno s prečkami in dekorativnim okvirjem', category: 'okna' },
  { id: 26, url: 'slike/okna1.jpg', title: 'Lesena okna po meri z visoko toplotno izolacijo', category: 'okna' },
  { id: 27, url: 'slike/okna2.jpg', title: 'Detajl lesenega okenskega profila in okovja', category: 'okna' },

  // VRATA
  { id: 108, url: 'slike/vrata-kotna-bela.jpg', title: 'Bela notranja vrata s profilirano oblogo v kotni postavitvi', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 109, url: 'slike/vrata-hodnik-bela.jpg', title: 'Komplet belih notranjih vrat na hodniku', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 110, url: 'slike/dvokrilna-vrata-bela.jpg', title: 'Dvokrilna bela kasetna vrata', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 111, url: 'slike/vrata-nadsvetloba-bela.jpg', title: 'Stilna bela vrata z nadsvetlobo', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 112, url: 'slike/vhodna-vrata-dvokrilna.jpg', title: 'Dvokrilna vhodna vrata s kasetami in kovano mrežo', category: 'vrata', subcategory: 'vhodna-vrata' },
  { id: 113, url: 'slike/vhodna-vrata-macesen.jpg', title: 'Lesena vhodna vrata za brunarico', category: 'vrata', subcategory: 'vhodna-vrata' },
  { id: 114, url: 'slike/vrata-poravnana-grce.jpg', title: 'Vrata, poravnana s steno, z naravnimi grčami', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 115, url: 'slike/notranja-vrata-hrast.jpg', title: 'Furnirana notranja vrata s širokim podbojem', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 116, url: 'slike/notranja-vrata-svetli-hrast.jpg', title: 'Notranja vrata v svetlem furnirju s črno kljuko', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 117, url: 'slike/notranja-vrata-temna.jpg', title: 'Notranja vrata v temnem furnirju', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 118, url: 'slike/notranja-vrata-siva.jpg', title: 'Siva notranja vrata s črno kljuko', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 60, url: 'slike/lok-vrata-oreh.jpg', title: 'Dvokrilna ločna vrata iz oreha z zasteklitvijo', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 61, url: 'slike/notranja-vrata-oreh.jpg', title: 'Kazetna notranja vrata v orehovem furnirju', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 62, url: 'slike/vrata-detajl-oreh.jpg', title: 'Detajl profilirane obloge in kazet iz oreha', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 70, url: 'slike/Vratazsteklom1.webp', title: 'Notranja vrata z zasteklitvijo in hrastovim podbojem', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 63, url: 'slike/notranja-vrata-bela.jpg', title: 'Bela kazetna notranja vrata s profilirano oblogo', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 64, url: 'slike/vrata-detajl-bela.jpg', title: 'Detajl profilov belih kazetnih vrat', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 31, url: 'slike/Vrata1.jpg', title: 'Notranja vrata po meri', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 32, url: 'slike/notranjastilnavrata.jpg', title: 'Stilna notranja vrata', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 33, url: 'slike/notranjastilnavrata1.jpg', title: 'Bela lakirana notranja vrata', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 34, url: 'slike/Starinskavrata1.jpg', title: 'Izdelava vrat v skladu s smernicami ZVKDS (Zavod za varstvo kulturne dediščine Slovenije)', category: 'vrata', subcategory: 'vhodna-vrata' },
  { id: 35, url: 'slike/Starinskavrata2.jpg', title: 'Izdelava vrat v skladu s smernicami ZVKDS (Zavod za varstvo kulturne dediščine Slovenije)', category: 'vrata', subcategory: 'vhodna-vrata' },
  { id: 36, url: 'slike/vrata2.jpg', title: 'Moderna notranja vrata s skritim podbojem', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 39, url: 'slike/vrata5.jpg', title: 'Notranja vrata poravnana s steno', category: 'vrata', subcategory: 'notranja-vrata' },
  { id: 40, url: 'slike/vrata3.jpg', title: 'Notranja vrata iz hrasta z naravnimi grčami', category: 'vrata', subcategory: 'notranja-vrata' },

  // STOPNICE
  { id: 119, url: 'slike/stopnice-hrast-temne.jpg', title: 'Lesene stopnice na kovinski konstrukciji', category: 'stopnice' },
  { id: 120, url: 'slike/stopnice-zavite.jpg', title: 'Zavite lesene stopnice z ograjo', category: 'stopnice' },
  { id: 121, url: 'slike/stopnice-zavite-ograja.jpg', title: 'Ukrivljena lesena ograja zavitih stopnic', category: 'stopnice' },
  { id: 46, url: 'slike/stopnice3.jpg', title: 'Stopnice z varnostno ograjo', category: 'stopnice' },
  { id: 47, url: 'slike/stopnice4.jpg', title: 'Estetsko dovršene moderne stopnice', category: 'stopnice' },

  // OPREMA STANOVANJ
  { id: 122, url: 'slike/topniska-delovni-koticek.jpg', title: 'Delovni kotiček z vgradno omaro in LED osvetlitvijo', category: 'oprema-stanovanj' },
  { id: 123, url: 'slike/topniska-dnevna.jpg', title: 'Opremljen dnevni prostor', category: 'oprema-stanovanj' },
  { id: 124, url: 'slike/topniska-kopalnica.jpg', title: 'Kopalniško pohištvo po meri', category: 'oprema-stanovanj' },
  { id: 125, url: 'slike/topniska-ogledalo.jpg', title: 'Predsoba z osvetljenim ogledalom', category: 'oprema-stanovanj' },
  { id: 65, url: 'slike/dnevna-tv-stena.jpg', title: 'TV stena z omarami in ratan vrati', category: 'oprema-stanovanj' },
  { id: 66, url: 'slike/knjizna-omara.jpg', title: 'Knjižna polica z lokom čez celo steno', category: 'oprema-stanovanj' },
  { id: 67, url: 'slike/kopalniski-element.jpg', title: 'Kopalniški element s predali po meri', category: 'oprema-stanovanj' },
  { id: 68, url: 'slike/police-oreh.jpg', title: 'Orehove police in okvir ogledala v kopalnici', category: 'oprema-stanovanj' },
  { id: 69, url: 'slike/wc-obloga.jpg', title: 'Stenska obloga in orehov pult v WC-ju', category: 'oprema-stanovanj' },
];

/** Photos for a service, including ones that mainly belong to another category. */
export const imagesForService = (serviceId: string): ProjectImage[] =>
  GALLERY_IMAGES.filter(img => img.category === serviceId || img.alsoIn?.includes(serviceId));
