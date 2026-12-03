import type { Metadata } from "next";

import { PRODUCTION_ORIGIN, requestPublicOrigin } from "@/lib/site";

/** Canonical production origin for JSON-LD and production metadata. */
export const SITE_URL = PRODUCTION_ORIGIN;

export function absoluteUrl(path: string, origin = SITE_URL) {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withSlash = normalized === "/" || normalized.endsWith("/") ? normalized : `${normalized}/`;
  return `${origin}${withSlash}`;
}

/** Document title, social tags and canonical stay on the same page URL. */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  images,
  origin = SITE_URL,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  images?: string[];
  origin?: string;
}): Metadata {
  const url = absoluteUrl(path, origin);
  const fullTitle = title.includes(BUSINESS.name) ? title : `${title} | ${BUSINESS.name}`;
  const imageEntries = images?.map((image) => ({ url: image }));

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: url,
      languages: { "ro-RO": url },
    },
    openGraph: {
      type,
      locale: "ro_RO",
      url,
      siteName: BUSINESS.name,
      title: fullTitle,
      description,
      ...(imageEntries ? { images: imageEntries } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(imageEntries ? { images } : {}),
    },
  };
}

/** Same as pageMetadata, but uses the Netlify host on staging so auditors stay on this site. */
export async function publicPageMetadata(
  input: Omit<Parameters<typeof pageMetadata>[0], "origin">,
): Promise<Metadata> {
  return pageMetadata({ ...input, origin: await requestPublicOrigin() });
}

export const BUSINESS = {
  name: "Alverna Dental Studio",
  legalName: "Alverna Dental Studio",
  description:
    "Cabinet stomatologic Cluj la Alverna Dental Studio: stomatologie, implant dentar, aparat dentar, profilaxie, pedodonție și urgențe stomatologice în Cluj-Napoca.",
  phone: "+40748085933",
  phoneDisplay: "+40 748 085 933",
  email: "contact@alvernadental.com",
  street: "Strada Alverna 33",
  city: "Cluj-Napoca",
  postalCode: "400469",
  country: "RO",
  region: "Cluj",
  latitude: 46.758115,
  longitude: 23.6122138,
  priceRange: "$$$",
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "21:00" },
    { days: ["Saturday"], opens: "09:00", closes: "15:00" },
  ],
  image: `${SITE_URL}/opengraph-image`,
  logo: `${SITE_URL}/icon`,
  sameAs: [
    "https://www.google.com/maps/place/Alverna+Dental+Studio",
    "https://www.instagram.com/alvernadentalstudio/",
    "https://www.facebook.com/AlvernaDentalStudio/",
  ],
} as const;

export type ServiceMeta = {
  slug: string;
  path: string;
  name: string;
  short: string;
};

export const SERVICES: ReadonlyArray<ServiceMeta> = [
  { slug: "implant-dentar", path: "/servicii/implant-dentar/", name: "Implant dentar", short: "Implantologie orală modernă cu plan personalizat." },
  { slug: "ortodontie", path: "/servicii/ortodontie/", name: "Ortodonție", short: "Aliniere dentară corectivă pentru adulți și copii." },
  { slug: "estetica-dentara", path: "/servicii/estetica-dentara/", name: "Estetică dentară", short: "Albire profesională, fațete și makeover de zâmbet." },
  { slug: "fatete-dentare", path: "/servicii/fatete-dentare/", name: "Fațete dentare", short: "Fațete ceramice și de compozit pentru un zâmbet armonios." },
  { slug: "coroana-dentara", path: "/servicii/coroana-dentara/", name: "Coroană dentară", short: "Coroane ceramice și metalo-ceramice cu fit precis." },
  { slug: "protetica", path: "/servicii/protetica/", name: "Protetică dentară", short: "Lucrări protetice fixe și mobile, soluții complete." },
  { slug: "endodontie", path: "/servicii/endodontie/", name: "Endodonție", short: "Tratament de canal modern, sub microscop." },
  { slug: "odontologie", path: "/servicii/odontologie/", name: "Odontologie", short: "Tratamente conservative pentru carii și leziuni dentare." },
  { slug: "chirurgie-dentara", path: "/servicii/chirurgie-dentara/", name: "Chirurgie dentară", short: "Extracții complexe, chirurgie orală minim invazivă." },
  { slug: "augmentarea-osoasa", path: "/servicii/augmentarea-osoasa/", name: "Augmentare osoasă", short: "Sinus lift și augmentări pentru implantologie." },
  { slug: "profilaxie", path: "/servicii/profilaxie/", name: "Profilaxie dentară", short: "Igienizare profesională airflow și consult preventiv." },
  { slug: "pedodontie", path: "/servicii/pedodontie/", name: "Pedodonție", short: "Stomatologie pediatrică prietenoasă și empatică." },
  { slug: "urgente-stomatologice", path: "/urgente-stomatologice-cluj/", name: "Urgențe stomatologice 24/7", short: "Urgențe stomatologice 24/7 în Cluj-Napoca, cu programare telefonică prealabilă." },
  { slug: "dentist-cluj", path: "/servicii/dentist-cluj/", name: "Dentist Cluj", short: "Stomatologie generală în Cluj-Napoca, cu plan personalizat." },
  { slug: "all-on-4-all-on-6", path: "/servicii/implant-dentar/all-on-4-all-on-6/", name: "Dinți ficși / All-on-X", short: "Dinți ficși pe implanturi, flux de lucru digital integrat și laborator propriu." },
  { slug: "aparat-dentar", path: "/servicii/aparat-dentar/", name: "Aparat dentar", short: "Aparat dentar fix metalic, ceramic, safir, lingual și alignere transparente." },
  { slug: "spark", path: "/servicii/aparat-dentar/spark/", name: "Alignere transparente", short: "Ortodonție cu alignere Spark și Angel Aligner." },
  { slug: "gutiera-de-contentie", path: "/servicii/aparat-dentar/gutiera-de-contentie/", name: "Gutieră de contenție", short: "Menținerea rezultatelor după tratamentul ortodontic." },
];

export const STATIC_ROUTES = [
  "/",
  "/servicii/",
  "/echipa/",
  "/echipa/radu-nichimis/",
  "/echipa/laura-grigorean/",
  "/echipa/andreea-parvu/",
  "/echipa/corina-holici/",
  "/blog/",
  "/cazuri/",
  "/tarife/",
  "/testimoniale/",
  "/contact/",
  "/turism-dentar/",
  "/politica-de-confidentialitate/",
  "/politica-de-cookies/",
  "/termeni-si-conditii/",
  "/urgente-stomatologice-cluj/",
  "/oferte-speciale/",
] as const;
