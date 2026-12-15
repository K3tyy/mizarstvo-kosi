// Shared SEO data: used by the app (client-side title updates) and by
// scripts/prerender.mjs (static HTML per route, sitemap, JSON-LD).
import { SERVICES, BUSINESS_NAME } from './constants';

export const SITE_URL = 'https://k3tyy.github.io/mizarstvo-kosi/';
export const SITE_NAME = BUSINESS_NAME;

export type PageType = 'domov' | 'o-nas' | 'storitve' | 'galerija' | 'kontakt';

export interface RouteState {
  page: PageType;
  serviceId: string | null;
}

export interface RouteMeta {
  path: string; // relative to SITE_URL, '' for home, always ends with '/' otherwise
  title: string;
  description: string;
  image?: string; // relative to SITE_URL
}

const PAGES: PageType[] = ['domov', 'o-nas', 'storitve', 'galerija', 'kontakt'];

/** Relative path (no leading slash) for a page, e.g. 'storitve/kuhinje/'. */
export const pathFor = (page: PageType, serviceId?: string | null): string => {
  if (page === 'domov') return '';
  if (page === 'storitve' && serviceId) return `storitve/${serviceId}/`;
  return `${page}/`;
};

/** Parse a path relative to the site base ('' / 'storitve/kuhinje/' ...). */
export const parsePath = (relPath: string): RouteState => {
  const parts = relPath.split(/[?#]/)[0].split('/').filter(Boolean);
  const page = parts[0] as PageType;
  if (!page || !PAGES.includes(page)) return { page: 'domov', serviceId: null };
  if (page === 'storitve' && parts[1] && SERVICES.some(s => s.id === parts[1])) {
    return { page, serviceId: parts[1] };
  }
  return { page, serviceId: null };
};


export const getRouteMeta = (state: RouteState): RouteMeta => {
  const path = pathFor(state.page, state.serviceId);
  switch (state.page) {
    case 'o-nas':
      return {
        path,
        title: 'O nas | MK Mizarstvo Kristjan Kosi',
        description: 'Družinsko mizarstvo iz Ormoža. Kristjan Kosi nadaljuje očetovo mizarsko tradicijo in izdeluje pohištvo po meri za Prlekijo, Ptuj, Ljutomer in okolico.',
      };
    case 'storitve': {
      const s = SERVICES.find(x => x.id === state.serviceId);
      if (s) {
        return {
          path,
          title: `${s.title} | MK Mizarstvo Kristjan Kosi`,
          description: `${s.title} iz lastne mizarske delavnice v Ormožu. ${s.description} Izmera, 3D izris, izdelava in montaža.`.slice(0, 300),
          image: s.image,
        };
      }
      return {
        path,
        title: 'Storitve | MK Mizarstvo Kristjan Kosi',
        description: 'Mizarske storitve v Ormožu: kuhinje po meri, vgradne omare, notranja in vhodna vrata, lesena okna (Eko sklad), stopnice, mize in opremljanje celotnih stanovanj.',
      };
    }
    case 'galerija':
      return {
        path,
        title: 'Galerija | MK Mizarstvo Kristjan Kosi',
        description: 'Fotografije izdelanih kuhinj, vgradnih omar, notranjih vrat, stopnic, miz in opreme stanovanj iz mizarske delavnice MK Mizarstvo Kristjan Kosi, Ormož.',
      };
    case 'kontakt':
      return {
        path,
        title: 'Kontakt | MK Mizarstvo Kristjan Kosi',
        description: 'Pokličite 051 626 066 ali 031 286 999, pišite na kristjan.kosimk@gmail.com. MK Mizarstvo Kristjan Kosi d.o.o., Kolodvorska cesta 4, 2270 Ormož. Svetovanje, izmera in ponudba.',
      };
    default:
      return {
        path: '',
        title: 'MK Mizarstvo Kristjan Kosi',
        description: 'Mizarstvo v Ormožu: kuhinje po meri, vgradne omare, notranja in vhodna vrata, lesena okna, stopnice in mize iz masivnega lesa. 3D izris, izdelava in montaža – Prlekija, Ptuj, Ljutomer.',
      };
  }
};

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'Kje se nahaja MK Mizarstvo Kristjan Kosi?',
    a: 'MK Mizarstvo Kristjan Kosi d.o.o. ima sedež na Kolodvorski cesti 4, 2270 Ormož. Delamo v Ormožu, Prlekiji, na Ptuju, v Ljutomeru in okolici.',
  },
  {
    q: 'Katere izdelke izdelujete?',
    a: 'Izdelujemo kuhinje po meri, vgradne in klasične omare (tudi skrite prehode), notranja in vhodna vrata, lesena okna, stopnice, mize iz masivnega lesa ter opremljamo celotna stanovanja in hiše.',
  },
  {
    q: 'Ali pred izdelavo pripravite 3D izris?',
    a: 'Da. Po pogovoru in natančni izmeri na objektu pripravimo 3D izris, da vidite, kako bo pohištvo izgledalo v vašem prostoru, preden ga izdelamo.',
  },
  {
    q: 'Ali lahko za lesena okna dobim subvencijo Eko sklada?',
    a: 'Da. Ob nakupu lesenih oken se lahko prijavite na javni poziv Eko sklada in pridobite nepovratna finančna sredstva.',
  },
  {
    q: 'Ali poskrbite tudi za montažo?',
    a: 'Da. Pohištvo izdelamo v lastni delavnici in ga tudi strokovno zmontiramo, tako da imate vse na enem mestu – od izmere do končne montaže.',
  },
  {
    q: 'Kako naročim ponudbo?',
    a: 'Pokličite nas na 051 626 066 ali 031 286 999 oziroma pišite na kristjan.kosimk@gmail.com. Dogovorimo se za ogled in izmero ter pripravimo ponudbo.',
  },
];
