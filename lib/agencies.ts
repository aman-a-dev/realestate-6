export const agencies = {
  globelink: {
    name: "GlobeLink Properties",
    logo: "/agencies/globelink.png",
    phone: "+251 000 000 000",
    location: "Addis Ababa, Ethiopia",
  },
  visco: {
    name: "Visco RealEstate",
    logo: "/agencies/visco.png",
    phone: "+251 000 000 000",
    location: "Addis Ababa, Ethiopia",
  },
  getch: {
    name: "Getch Real Estate",
    logo: "/agencies/getch.png",
    phone: "+251 000 000 000",
    location: "Addis Ababa, Ethiopia",
  },
  capital: {
    name: "Capital Properties",
    logo: "/agencies/capital.png",
    phone: "+251 000 000 000",
    location: "Addis Ababa, Ethiopia",
  },
  goldenkey: {
    name: "GoldenKey Properties",
    logo: "/agencies/goldenkey.png",
    phone: "+251 000 000 000",
    location: "Addis Ababa, Ethiopia",
  },
  goldenkey2: {
    name: "GoldenKey Properties",
    logo: "/agencies/goldenkey2.png",
    phone: "+251 000 000 000",
    location: "Addis Ababa, Ethiopia",
  },
  etcl: {
    name: "Etcl RealEstate",
    logo: "/agencies/etcl.png",
    phone: "+251 000 000 000",
    location: "Addis Ababa, Ethiopia",
  },
  abyssnia: {
    name: "Abyssnia RealEstate",
    logo: "/agencies/abyssnia.png",
    phone: "+251 000 000 000",
    location: "Addis Ababa, Ethiopia",
  },
  genesis: {
    name: "Genesis RealEstate",
    logo: "/agencies/genesis.png",
    phone: "+251 000 000 000",
    location: "Addis Ababa, Ethiopia",
  },
  nehu: {
    name: "NeHu RealEstate",
    logo: "/agencies/nehu.png",
    phone: "+251 000 000 000",
    location: "Addis Ababa, Ethiopia",
  },
  semay: {
    name: "Semay RealEstate",
    logo: "/agencies/semay.png",
    phone: "+251 000 000 000",
    location: "Addis Ababa, Ethiopia",
  },
  ulima: {
    name: "Ulima RealEstate",
    logo: "/agencies/ulima.png",
    phone: "+251 000 000 000",
    location: "Addis Ababa, Ethiopia",
  },
  default: {
    name: "Real Estate",
    logo: "/logo.png",
    phone: "+251 900 000 000",
    location: "Addis Ababa, Ethiopia",
  },
} as const;

export type AgencySlug = keyof typeof agencies;

export function getAgency(slug: string) {
  return agencies[slug as AgencySlug] ?? agencies.default;
}
