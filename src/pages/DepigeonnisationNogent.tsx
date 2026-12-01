import { Link } from "react-router-dom";
import { Church, Factory, FileText, Home, Landmark, Store, Trees } from "lucide-react";
import heroImage from "@/assets/pigeon-hero.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Nogent",
  postalCode: "52800",
  region: "Haute-Marne",
  slug: "/depigeonnisation-nogent",
  title: "Entreprise de dépigeonnage à Nogent (52) | Devis gratuit",
  description:
    "Pigeons sur vos rebords et balcons à Nogent ? Un fauconnier de métier vous trouve la bonne protection. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Maisons, ateliers et centre-ville",
    text: "Des pigeons sous l'avancée du toit ou sur les rebords de l'atelier ? À Nogent, je repère leurs points de pose et je protège juste là où il faut.",
    highlight: "Une protection ciblée, sans tuer les oiseaux",
    signsLabel: "Toit, rebord ou atelier : par où commencer ?",
    image: heroImage,
    imageAlt: "Pigeon posé devant une lucarne, sur un toit de tuiles",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["soucelier", "muller", "bromann"],
  why: {
    title: "Pourquoi les pigeons restent-ils à Nogent ?",
    intro: "Entre la vallée de la Traire, les ateliers et les vieilles maisons, les pigeons trouvent facilement où se poser.",
    items: [
      { icon: Factory, title: "Des ateliers et des hangars", text: "toits en tôle, poutres et portes ouvertes." },
      { icon: Home, title: "Des maisons anciennes", text: "avancées de toit, lucarnes et corniches." },
      { icon: Church, title: "Des clochers", text: "Saint-Jean et Saint-Germain offrent de hauts perchoirs." },
      { icon: Trees, title: "La vallée", text: "des arbres, de l'eau et des champs tout autour." },
    ],
  },
  how: {
    title: "Comment éloigner les pigeons durablement ?",
    intro: "Poser des pics partout ne sert à rien. Ce qui marche, c'est de protéger les bons endroits.",
    steps: [
      { title: "J'observe les points de pose", text: "Les fientes au sol montrent où les pigeons se tiennent. Je pars de là." },
      { title: "Je protège ces points en premier", text: "Pics ou fils sur les rebords, filet devant une ouverture : chaque endroit a sa solution." },
      { title: "Je contrôle après la pose", text: "Je vérifie qu'ils ne se sont pas simplement décalés sur le rebord d'à côté." },
    ],
    after: (
      <>
        Vous trouverez toutes les solutions sur la page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Voici les secteurs de Nogent où j'interviens le plus.",
    items: [
      { icon: Store, title: "Le centre et la place Charles-de-Gaulle", text: "façades, commerces et enseignes." },
      { icon: Church, title: "Autour de l'église Saint-Jean", text: "maisons anciennes et toitures." },
      { icon: Landmark, title: "Autour de l'église Saint-Germain", text: "rebords, corniches et gouttières." },
      { icon: Trees, title: "Nogent-le-Bas et la vallée de la Traire", text: "maisons, granges et dépendances." },
      { icon: Factory, title: "La zone industrielle", text: "ateliers, entrepôts et charpentes." },
      { icon: Home, title: "Les lotissements", text: "pavillons, cheminées et panneaux solaires." },
    ],
  },
  price: {
    paragraphs: [
      "Protéger trois rebords ne coûte pas le prix d'un atelier entier. Le tarif dépend de la surface, du dispositif, de la hauteur et de l'accès.",
      "Le devis est gratuit. Il dit précisément quels endroits seront protégés, pour éviter les surprises.",
    ],
    aside: { icon: FileText, title: "Tout est écrit", text: "Les zones protégées, le dispositif et le nettoyage s'il est demandé." },
  },
  local: [
    {
      kind: "levels",
      target: true,
      title: "Toit, rebord ou atelier : par où commencer ?",
      intro: "Je commence toujours par l'endroit qui pose le plus de problèmes.",
      items: [
        { title: "Les rebords de fenêtre", text: "les plus simples à protéger, avec des pics ou des fils." },
        { title: "L'avancée du toit", text: "les pigeons y dorment à l'abri : fils tendus ou pics sur les chevrons." },
        { title: "Les combles et greniers", text: "on ferme l'accès après avoir vérifié qu'ils sont vides." },
        { title: "Les ateliers", text: "filet sous la charpente ou devant les ouvertures." },
      ],
    },
    {
      kind: "text",
      title: "Ateliers : protéger le lieu de travail",
      paragraphs: [
        "À Nogent, ville de la coutellerie, beaucoup d'ateliers ont de grandes portes et des toits hauts. Les pigeons y entrent facilement et se posent sur les poutres, au-dessus des postes de travail.",
        "Leurs fientes salissent les pièces et les sols. Un filet tendu sous la charpente les empêche de se poser, sans gêner le travail en dessous.",
      ],
      aside: { icon: Factory, title: "Un local professionnel ?", text: "On choisit ensemble le moment de la pose pour gêner le moins possible." },
    },
    {
      kind: "dos",
      title: "Les bons réflexes en attendant la pose",
      intro: "Quelques gestes simples, et quelques erreurs à éviter.",
      yes: [
        { text: "Humidifier les fientes avant de nettoyer, avec gants et masque." },
        { text: "Fermer les poubelles et ramasser les restes de repas." },
        { text: "Prendre une photo des endroits salis." },
      ],
      no: [
        { text: "Nourrir les pigeons, même un peu." },
        { text: "Boucher un trou sans savoir s'il y a des oiseaux dedans." },
        { text: "Monter seul sur un toit glissant pour poser des pics." },
      ],
    },
  ],
  call: {
    title: "Des pigeons à Nogent ?",
    text: "Dites-moi où vous voyez des fientes : c'est le meilleur indice pour savoir où protéger.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Nogent ?", answer: "Il dépend des endroits à protéger, du dispositif, de la hauteur et de l'accès. Le devis est gratuit et vous le recevez avant toute pose." },
    { question: "Faut-il protéger toute la maison ?", answer: "Non. Je protège les endroits où les pigeons se posent et entrent. Les autres restent comme ils sont." },
    { question: "Pouvez-vous intervenir dans un atelier en activité ?", answer: "Oui. On choisit ensemble le moment de la pose pour gêner le moins possible." },
    { question: "Pourquoi les pigeons reviennent-ils toujours au même endroit ?", answer: "Ils sont très fidèles à leur lieu de repos. Tant qu'ils peuvent s'y poser, ils reviennent, même si on les chasse." },
    { question: "Les pics blessent-ils les oiseaux ?", answer: "Non. Ils les empêchent simplement de se poser, sans les blesser." },
    { question: "Intervenez-vous autour de Nogent ?", answer: "Oui : Odival, Donnemarie, Essey-les-Eaux, Is-en-Bassigny, Biesles, Mandres-la-Côte et les autres villages du secteur. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Nogent en Haute-Marne, entre Chaumont et Langres : je m'y déplace, comme dans tout le département.",
    links: [
      { label: "Dépigeonnage Langres", to: "/depigeonnisation-langres" },
      { label: "Dépigeonnage Chaumont", to: "/depigeonnisation-chaumont" },
      { label: "Dépigeonnage Chalindrey", to: "/depigeonnisation-chalindrey" },
      { label: "Dépigeonnage Bourbonne-les-Bains", to: "/depigeonnisation-bourbonne-les-bains" },
    ],
    also: "Un autre nuisible à Nogent ?",
    note: (
      <>
        Des rats dans l'atelier ? Voyez la page{" "}<Link to="/deratisation-nogent" className={textLink}>dératisation à Nogent</Link>.
      </>
    ),
  },
};

const DepigeonnisationNogent = () => <RodentTownPage town={town} />;

export default DepigeonnisationNogent;
