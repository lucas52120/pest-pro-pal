export type CityLink = { label: string; to: string };
export type CityEntry = { name: string; links: CityLink[] };

/** Villes couvertes par GF Nuisibles et pages services associees. */
export const CITIES: CityEntry[] = [
  { name: "Chaumont", links: [
    { label: "Dératisation", to: "/deratisation-chaumont" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-chaumont" },
    { label: "Dépigeonnisation", to: "/depigeonnisation-chaumont" },
    { label: "Taupes", to: "/taupes-chaumont" },
    { label: "Cafards & Blattes", to: "/cafards-blattes-chaumont" },
    { label: "Punaises de lit", to: "/punaises-de-lit-chaumont" },
    { label: "Désinsectisation", to: "/desinsectisation-chaumont" },
    { label: "Chenilles processionnaires", to: "/chenilles-processionnaires-chaumont" },
  ]},
  { name: "Langres", links: [
    { label: "Dératisation", to: "/deratisation-langres" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-langres" },
    { label: "Dépigeonnisation", to: "/depigeonnisation-langres" },
    { label: "Taupes", to: "/taupes-langres" },
    { label: "Cafards & Blattes", to: "/cafards-blattes-langres" },
    { label: "Punaises de lit", to: "/punaises-de-lit-langres" },
    { label: "Désinsectisation", to: "/desinsectisation-langres" },
    { label: "Chenilles processionnaires", to: "/chenilles-processionnaires-langres" },
  ]},
  { name: "Nogent", links: [
    { label: "Dératisation", to: "/deratisation-nogent" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-nogent" },
    { label: "Dépigeonnisation", to: "/depigeonnisation-nogent" },
    { label: "Taupes", to: "/taupes-nogent" },
    { label: "Cafards & Blattes", to: "/cafards-blattes-nogent" },
  ]},
  { name: "Saint-Dizier", links: [
    { label: "Dératisation", to: "/deratisation-saint-dizier" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-saint-dizier" },
    { label: "Dépigeonnisation", to: "/depigeonnisation-saint-dizier" },
    { label: "Taupes", to: "/taupes-saint-dizier" },
    { label: "Cafards & Blattes", to: "/cafards-blattes-saint-dizier" },
    { label: "Punaises de lit", to: "/punaises-de-lit-saint-dizier" },
    { label: "Désinsectisation", to: "/desinsectisation-saint-dizier" },
    { label: "Chenilles processionnaires", to: "/chenilles-processionnaires-saint-dizier" },
  ]},
  { name: "Joinville", links: [
    { label: "Dératisation", to: "/deratisation-joinville" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-joinville" },
    { label: "Dépigeonnisation", to: "/depigeonnisation-joinville" },
    { label: "Taupes", to: "/taupes-joinville" },
    { label: "Cafards & Blattes", to: "/cafards-blattes-joinville" },
    { label: "Punaises de lit", to: "/punaises-de-lit-joinville" },
  ]},
  { name: "Wassy", links: [
    { label: "Dératisation", to: "/deratisation-wassy" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-wassy" },
    { label: "Dépigeonnisation", to: "/depigeonnisation-wassy" },
    { label: "Taupes", to: "/taupes-wassy" },
  ]},
  { name: "Bourbonne-les-Bains", links: [
    { label: "Dératisation", to: "/deratisation-bourbonne-les-bains" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-bourbonne-les-bains" },
    { label: "Dépigeonnisation", to: "/depigeonnisation-bourbonne-les-bains" },
    { label: "Taupes", to: "/taupes-bourbonne-les-bains" },
    { label: "Cafards & Blattes", to: "/cafards-blattes-bourbonne-les-bains" },
    { label: "Punaises de lit", to: "/punaises-de-lit-bourbonne-les-bains" },
  ]},
  { name: "Bologne", links: [
    { label: "Dératisation", to: "/deratisation-bologne" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-bologne" },
    { label: "Taupes", to: "/taupes-bologne" },
  ]},
  { name: "Montier-en-Der", links: [
    { label: "Dératisation", to: "/deratisation-montier-en-der" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-montier-en-der" },
    { label: "Dépigeonnisation", to: "/depigeonnisation-montier-en-der" },
    { label: "Taupes", to: "/taupes-montier-en-der" },
  ]},
  { name: "Chalindrey", links: [
    { label: "Dératisation", to: "/deratisation-chalindrey" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-chalindrey" },
    { label: "Dépigeonnisation", to: "/depigeonnisation-chalindrey" },
    { label: "Taupes", to: "/taupes-chalindrey" },
  ]},
  { name: "Froncles", links: [
    { label: "Dératisation", to: "/deratisation-froncles" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-froncles" },
    { label: "Taupes", to: "/taupes-froncles" },
  ]},
  { name: "Châteauvillain", links: [
    { label: "Dératisation", to: "/deratisation-chateauvillain" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-chateauvillain" },
    { label: "Taupes", to: "/taupes-chateauvillain" },
  ]},
  { name: "Arc-en-Barrois", links: [
    { label: "Dératisation", to: "/deratisation-arc-en-barrois" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-arc-en-barrois" },
    { label: "Taupes", to: "/taupes-arc-en-barrois" },
  ]},
  { name: "Semoutiers-Montsaon", links: [
    { label: "Dératisation", to: "/deratisation-semoutiers-montsaon" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-semoutiers-montsaon" },
    { label: "Taupes", to: "/taupes-semoutiers-montsaon" },
  ]},
  { name: "Troyes", links: [
    { label: "Dératisation", to: "/deratisation-troyes" },
    { label: "Dépigeonnisation", to: "/depigeonnisation-troyes" },
  ]},
  { name: "Bar-sur-Aube", links: [
    { label: "Dératisation", to: "/deratisation-bar-sur-aube" },
    { label: "Guêpes & Frelons", to: "/guepes-frelons-bar-sur-aube" },
    { label: "Dépigeonnisation", to: "/depigeonnisation-bar-sur-aube" },
    { label: "Taupes", to: "/taupes-bar-sur-aube" },
    { label: "Cafards & Blattes", to: "/cafards-blattes-bar-sur-aube" },
  ]},
  { name: "Vitry-le-François", links: [
    { label: "Dépigeonnisation", to: "/depigeonnisation-vitry-le-francois" },
  ]},
  { name: "Neufchâteau", links: [
    { label: "Dératisation", to: "/deratisation-neufchateau" },
    { label: "Dépigeonnisation", to: "/depigeonnisation-neufchateau" },
  ]},
];
