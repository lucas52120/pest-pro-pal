import { Link } from "react-router-dom";
import { Calendar, Church, FileText, Grape, Home, Landmark, Mountain, SprayCan, Store, Warehouse, Waves } from "lucide-react";
import heroImage from "@/assets/pigeons-toit.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Bar-sur-Aube",
  postalCode: "10200",
  region: "Aube",
  slug: "/depigeonnisation-bar-sur-aube",
  title: "Entreprise de dépigeonnage à Bar-sur-Aube (10)",
  description:
    "Les pigeons ont pris vos balcons ou votre toit à Bar-sur-Aube ? Filets et pics, sans leur faire de mal. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Maisons, caves et bâtiments",
    text: "Des pigeons sous le toit ou dans la cuverie ? À Bar-sur-Aube, je ferme leurs accès et je protège les rebords, sans leur faire de mal.",
    highlight: "Maisons du centre et bâtiments viticoles",
    signsLabel: "Maison du centre ou bâtiment viticole : que protéger ?",
    image: heroImage,
    imageAlt: "Pigeons posés sur une lucarne et le bord d'un toit",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["soucelier", "rigny", "bromann"],
  why: {
    title: "Pourquoi les pigeons s'installent-ils à Bar-sur-Aube ?",
    intro: "Une petite ville au pied de la colline, entourée de vignes : des toits anciens, des bâtiments ouverts et peu de dérangement.",
    items: [
      { icon: Church, title: "Les églises", text: "Saint-Pierre et Saint-Maclou, avec leurs corniches et clochers." },
      { icon: Home, title: "Les toits anciens", text: "tuiles, lucarnes et greniers." },
      { icon: Grape, title: "Les bâtiments viticoles", text: "cuveries, hangars et pressoirs souvent ouverts." },
      { icon: Waves, title: "L'Aube", text: "de l'eau et des berges calmes." },
    ],
  },
  how: {
    title: "Comment protéger un bâtiment viticole des pigeons ?",
    intro: "Dans une cuverie ou un hangar, les fientes n'ont rien à faire près du matériel et du raisin.",
    steps: [
      { title: "Je repère les entrées", text: "Portes, fenêtres hautes, trous dans la toiture : par où les pigeons arrivent." },
      { title: "Je pose un filet", text: "Sous la charpente ou devant les ouvertures, selon le bâtiment." },
      { title: "Je protège l'extérieur", text: "Pics ou fils sur les rebords et les avancées de toit." },
    ],
    after: (
      <>
        Pour les rongeurs dans les chais, voyez la page{" "}<Link to="/deratisation-agricole" className={textLink}>dératisation agricole et viticole</Link>. Les méthodes anti-pigeons sont sur la page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage</Link>.
      </>
    ),
  },
  where: {
    intro: "Voici les secteurs de Bar-sur-Aube où j'interviens le plus.",
    items: [
      { icon: Church, title: "Autour de l'église Saint-Pierre", text: "maisons du centre, toits et corniches." },
      { icon: Landmark, title: "Le secteur de Saint-Maclou", text: "façades anciennes et rebords." },
      { icon: Mountain, title: "Le pied de la colline Sainte-Germaine", text: "maisons, jardins et dépendances." },
      { icon: Waves, title: "La promenade de la Gravière", text: "maisons au bord de l'Aube." },
      { icon: Grape, title: "Vers les vignes de la Côte des Bar", text: "cuveries, hangars et caves." },
      { icon: Store, title: "Le centre-ville", text: "commerces, enseignes et vitrines." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du dispositif, de la hauteur et de l'accès. Un bâtiment viticole ne se chiffre pas comme une maison de ville.",
      "Le devis est gratuit. Pour une exploitation, on peut poser en dehors des vendanges, quand c'est plus calme.",
    ],
    aside: { icon: Calendar, title: "Le bon moment", text: "On fixe la date selon votre activité." },
  },
  local: [
    {
      kind: "cards",
      target: true,
      title: "Maison du centre ou bâtiment viticole : que protéger ?",
      intro: "Selon le bâtiment, je ne pose pas la même chose. Aucune solution ne tue les pigeons.",
      items: [
        { icon: Home, title: "Maison du centre", text: "pics ou fils sur les corniches, grillage sur les entrées du grenier." },
        { icon: Grape, title: "Cuverie ou pressoir", text: "un filet sous la charpente pour garder le matériel propre." },
        { icon: Warehouse, title: "Hangar de stockage", text: "un filet devant les grandes ouvertures ou sous les poutres." },
        { icon: Store, title: "Commerce", text: "pics ou fils sur l'enseigne et le rebord de la vitrine." },
      ],
    },
    {
      kind: "text",
      title: "Fientes et hygiène dans les bâtiments viticoles",
      paragraphs: [
        "Les fientes de pigeons portent des microbes. Dans un local où l'on travaille le raisin ou le vin, elles n'ont pas leur place sur le matériel ou les sols.",
        "Les empêcher d'entrer, c'est aussi moins de nettoyage avant chaque vendange.",
      ],
      aside: { icon: SprayCan, title: "Nettoyage et désinfection", text: "Sur demande, prévus au devis." },
    },
    {
      kind: "dos",
      title: "Les bons réflexes en attendant",
      intro: "Quelques gestes simples avant ma visite.",
      yes: [
        { text: "Fermer les portes du hangar quand c'est possible." },
        { text: "Ranger les sacs et le matériel à l'abri." },
        { text: "Humidifier les fientes avant de les ramasser." },
      ],
      no: [
        { text: "Laisser des restes de nourriture dehors." },
        { text: "Fermer un toit avec des pigeons à l'intérieur." },
        { text: "Balayer à sec dans un local fermé." },
      ],
    },
  ],
  call: {
    title: "Des pigeons à Bar-sur-Aube ?",
    text: "Maison, commerce ou bâtiment viticole : décrivez-moi l'endroit et je vous propose une solution.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Bar-sur-Aube ?", answer: "Il dépend de la surface, du dispositif, de la hauteur et de l'accès. Le devis est gratuit." },
    { question: "Vous venez jusqu'à Bar-sur-Aube ?", answer: "Oui, je me déplace dans l'Aube, à Bar-sur-Aube et dans la Côte des Bar." },
    { question: "Pouvez-vous protéger une cuverie ?", answer: "Oui, en général avec un filet sous la charpente ou devant les ouvertures, selon le bâtiment." },
    { question: "Quand poser dans une exploitation ?", answer: "En dehors des périodes chargées, comme les vendanges. On fixe la date ensemble." },
    { question: "Les pigeons sont-ils tués ?", answer: "Non. Je les empêche d'entrer et de se poser, sans les blesser." },
    { question: "Intervenez-vous autour de Bar-sur-Aube ?", answer: "Oui : Bayel, Proverville, Fontaine, Arsonval, Colombé-le-Sec, Bergères, Ailleville, Baroville et les villages de la Côte des Bar. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je me déplace à Bar-sur-Aube et dans toute la Côte des Bar.",
    links: [
      { label: "Dépigeonnage Troyes", to: "/depigeonnisation-troyes" },
      { label: "Dépigeonnage Chaumont", to: "/depigeonnisation-chaumont" },
      { label: "Dépigeonnage Joinville", to: "/depigeonnisation-joinville" },
      { label: "Dépigeonnage Langres", to: "/depigeonnisation-langres" },
    ],
    also: "Un autre nuisible à Bar-sur-Aube ?",
    note: (
      <>
        Des taupes dans le jardin ? Voyez la page{" "}<Link to="/taupes-bar-sur-aube" className={textLink}>taupier à Bar-sur-Aube</Link>.
      </>
    ),
  },
};

const DepigeonnisationBarSurAube = () => <RodentTownPage town={town} />;

export default DepigeonnisationBarSurAube;
