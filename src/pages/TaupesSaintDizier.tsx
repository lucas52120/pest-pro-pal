import { Link } from "react-router-dom";
import { Building2, Factory, FileText, Home, Landmark, Sprout, Trees, Trophy, Users, Waves } from "lucide-react";
import heroImage from "@/assets/taupinieres-ligne.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Saint-Dizier",
  postalCode: "52100",
  region: "Haute-Marne",
  slug: "/taupes-saint-dizier",
  title: "Taupier à Saint-Dizier (52) : piégeage de taupes",
  description:
    "Encore des taupinières sur votre pelouse à Saint-Dizier ? Confiez-les à un piégeur agréé, sans produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Pavillons, lotissements et terrains publics",
    text: "La pelouse refaite au printemps est déjà criblée de taupinières ? Je trouve les galeries qui servent et je piège, sans produit chimique.",
    highlight: "Piégeur agréé, pièges posés et retirés par moi",
    signsLabel: "Une ou plusieurs taupes ? Ce que disent les monticules",
    image: heroImage,
    imageAlt: "Une rangée de taupinières de terre fraîche sur une pelouse",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["coustillet", "bromann", "mathieu"],
  why: {
    title: "Pourquoi tant de taupes dans les jardins bragards ?",
    intro: "Saint-Dizier est entourée de prairies et traversée par la Marne. Les taupes y trouvent un sol riche, et passent facilement d'un jardin à l'autre.",
    items: [
      { icon: Waves, title: "La vallée de la Marne", text: "des terres alluviales profondes, faciles à creuser." },
      { icon: Home, title: "Des jardins qui se touchent", text: "en lotissement, une galerie traverse souvent plusieurs terrains." },
      { icon: Sprout, title: "Des pelouses arrosées", text: "un gazon entretenu attire les vers, donc les taupes." },
      { icon: Trees, title: "Les espaces verts", text: "talus, bords de route et parcs servent de réserve." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Saint-Dizier ?",
    intro: "Reboucher ou ratisser chaque matin ne change rien : la taupe continue sous la surface. Il faut l'attraper dans la galerie qu'elle utilise.",
    steps: [
      { title: "Je cherche le passage principal", text: "Souvent le long d'une clôture, d'une bordure ou d'une allée, là où la taupe circule chaque jour." },
      { title: "Je piège sans produit", text: "Des pièges mécaniques posés dans la galerie, réglés et signalés, loin des enfants." },
      { title: "Je suis l'activité", text: "À chaque contrôle, je regarde si de la terre fraîche réapparaît, et je déplace les pièges si besoin." },
    ],
    after: (
      <>
        Comprendre comment vit une taupe aide à ne pas perdre de temps : voyez la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Du centre aux lotissements récents, voici où je piège le plus à Saint-Dizier.",
    items: [
      { icon: Home, title: "La Noue et Gigny", text: "pavillons avec grandes pelouses et potagers." },
      { icon: Building2, title: "Le Vert-Bois", text: "espaces verts entre les immeubles, entretenus par le bailleur." },
      { icon: Factory, title: "Marnaval et le Clos-Mortier", text: "jardins de maisons anciennes et terrains en bord de Marne." },
      { icon: Landmark, title: "Le centre-ville", text: "jardins clos derrière les maisons de ville." },
      { icon: Trophy, title: "Stades et terrains de sport", text: "un sol bosselé qui gêne le jeu et peut faire tomber." },
      { icon: Trees, title: "Les villages autour", text: "Bettancourt, Chancenay, Valcourt : grands terrains et vergers." },
    ],
  },
  price: {
    paragraphs: [
      "Il n'y a pas de prix unique : tout dépend de la surface, du nombre de galeries actives et des contrôles nécessaires.",
      "Après avoir vu le terrain, je vous donne le prix et le nombre de passages prévus. Rien ne se fait avant votre accord.",
    ],
    aside: { icon: FileText, title: "Plusieurs voisins concernés ?", text: "Prévenez-moi : on peut organiser les passages le même jour, et chacun reçoit son devis." },
  },
  local: [
    {
      kind: "levels",
      target: true,
      title: "Une ou plusieurs taupes ? Ce que disent les monticules",
      intro: "Le nombre de taupinières ne dit pas grand-chose. Leur disposition, si.",
      items: [
        { title: "Un petit groupe", text: "Quelques monticules au même endroit : souvent une taupe qui explore. C'est le moment d'agir." },
        { title: "Une ligne qui avance", text: "Des taupinières alignées vers une haie ou une allée : une galerie de passage, idéale pour piéger." },
        { title: "Partout dans le terrain", text: "Un réseau installé, parfois plusieurs taupes : il faudra plus de pièges et de contrôles." },
      ],
      columns: "lg:grid-cols-3",
    },
    {
      kind: "text",
      title: "Lotissements : quand la taupe passe chez le voisin",
      paragraphs: [
        "Dans un lotissement, les galeries ignorent les clôtures. Une taupe attrapée chez vous peut être remplacée par celle du jardin d'à côté.",
        "Si vos voisins ont aussi des taupinières, le mieux est de traiter les terrains en même temps. Parlez-en avec eux : un seul déplacement, et moins de risque de retour.",
      ],
      aside: { icon: Users, title: "Un syndic ou un bailleur ?", text: "Pour les espaces verts d'une résidence, je fais un devis global et je signale les zones piégées aux résidents." },
    },
    {
      kind: "list",
      title: "Stades, écoles, espaces verts : les terrains publics",
      intro: "Sur un terrain ouvert au public, une taupinière est aussi un risque de chute.",
      items: [
        { title: "Les horaires", text: "je pose les pièges quand le terrain est fermé ou peu fréquenté." },
        { title: "La sécurité", text: "chaque zone piégée est signalée, loin des passages." },
        { title: "Les documents", text: "un devis pour engager la dépense, et une facture déposée sur Chorus Pro." },
      ],
      aside: { icon: Landmark, title: "Une commune ?", text: (
        <>
          Voyez aussi la page{" "}<Link to="/deratisation-collectivites" className={textLink}>dératisation pour les communes</Link>.
        </>
      ) },
    },
  ],
  call: {
    title: "Des taupes à Saint-Dizier ?",
    text: "Dites-moi le quartier et la surface du terrain : je vous propose une date.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un taupier à Saint-Dizier ?", answer: "Il dépend de la surface, des galeries actives et du nombre de contrôles. Le devis est gratuit et vous donne le prix exact, avant le premier piège." },
    { question: "Les taupes de mon voisin vont-elles revenir chez moi ?", answer: "C'est possible : les galeries passent sous les clôtures. Traiter les terrains voisins en même temps limite ce risque." },
    { question: "Faut-il reboucher les taupinières ?", answer: "Pas avant ma visite : les monticules frais me montrent où passe la taupe. Vous pourrez étaler la terre ensuite." },
    { question: "Intervenez-vous sur les terrains de sport ?", answer: "Oui, pour les communes et les clubs. Je pose les pièges hors des heures d'utilisation et je signale chaque zone." },
    { question: "Intervenez-vous autour de Saint-Dizier ?", answer: "Oui : Bettancourt-la-Ferrée, Chancenay, Valcourt, Hallignicourt, Perthes, Eurville-Bienville, Chamouilley, Roches-sur-Marne et tout le nord haut-marnais. Appelez le 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Depuis Chaumont, je viens dans tout le nord de la Haute-Marne.",
    links: [
      { label: "Taupier Joinville", to: "/taupes-joinville" },
      { label: "Taupier Wassy", to: "/taupes-wassy" },
      { label: "Taupier Montier-en-Der", to: "/taupes-montier-en-der" },
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
    ],
    also: "Aussi à Saint-Dizier :",
    note: (
      <>
        Des racines ou des bulbes mangés ? C'est sûrement un campagnol : voyez la{" "}<Link to="/deratisation-saint-dizier" className={textLink}>dératisation à Saint-Dizier</Link>.
      </>
    ),
  },
};

const TaupesSaintDizier = () => <RodentTownPage town={town} />;

export default TaupesSaintDizier;
