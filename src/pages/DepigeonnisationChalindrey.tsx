import { Link } from "react-router-dom";
import { Droplets, FileText, Home, MapPin, Store, Train, Utensils, Warehouse, Wheat } from "lucide-react";
import heroImage from "@/assets/pigeons-rebord.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Chalindrey",
  postalCode: "52600",
  region: "Haute-Marne",
  slug: "/depigeonnisation-chalindrey",
  title: "Entreprise de dépigeonnage à Chalindrey (52) | Devis gratuit",
  description:
    "Vos façades sont tachées par les pigeons à Chalindrey ? On installe filets ou pics, sans leur faire de mal. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Gare, maisons et bâtiments",
    text: "Des pigeons sur les toits près de la gare ou sur votre façade ? À Chalindrey, je protège rebords, balcons et greniers, sans tuer les oiseaux.",
    highlight: "Une protection adaptée à chaque façade",
    signsLabel: "Façade tachée : comment l'éviter ?",
    image: heroImage,
    imageAlt: "Deux pigeons posés sur le rebord d'une fenêtre ancienne",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["muller", "soucelier", "coustillet"],
  why: {
    title: "Pourquoi les pigeons se plaisent-ils à Chalindrey ?",
    intro: "Une ville de cheminots, avec ses grands bâtiments ferroviaires et ses maisons alignées : les perchoirs ne manquent pas.",
    items: [
      { icon: Train, title: "Les bâtiments ferroviaires", text: "grands toits, charpentes et auvents." },
      { icon: Home, title: "Les maisons alignées", text: "rebords et gouttières à la suite." },
      { icon: Wheat, title: "Les champs du plateau", text: "du grain tout autour." },
      { icon: Utensils, title: "Les abords des commerces", text: "miettes et poubelles." },
    ],
  },
  how: {
    title: "Comment empêcher les pigeons de salir la façade ?",
    intro: "Les traînées sur une façade viennent toujours d'un rebord au-dessus. C'est lui qu'il faut protéger.",
    steps: [
      { title: "Je remonte à la source", text: "Je regarde au-dessus des taches : corniche, appui, gouttière ou avancée de toit." },
      { title: "Je protège le perchoir", text: "Pics ou fils tendus sur le rebord, pour que les pigeons ne s'y posent plus." },
      { title: "Je vous conseille pour la suite", text: "Une fois le rebord protégé, ça vaut la peine de nettoyer la façade." },
    ],
    after: (
      <>
        Toutes les solutions sont sur la page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage</Link>.
      </>
    ),
  },
  where: {
    intro: "Voici les secteurs de Chalindrey où j'interviens le plus.",
    items: [
      { icon: Train, title: "Le quartier de la gare", text: "maisons, toits et auvents autour des voies." },
      { icon: Warehouse, title: "Le secteur de la rotonde", text: "grands bâtiments et charpentes." },
      { icon: Store, title: "L'avenue Gambetta", text: "façades, commerces et rebords." },
      { icon: Home, title: "Les quartiers de maisons", text: "pavillons, cheminées et panneaux solaires." },
      { icon: MapPin, title: "Culmont, tout à côté", text: "maisons et dépendances." },
      { icon: Wheat, title: "Les hameaux du plateau", text: "granges et corps de ferme." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du dispositif, de la hauteur et de l'accès. Protéger une corniche demande souvent une échelle ou une nacelle.",
      "Le devis est gratuit et dit exactement quels rebords seront protégés.",
    ],
    aside: { icon: FileText, title: "Un devis précis", text: "La longueur de rebord, le dispositif et le prix." },
  },
  local: [
    {
      kind: "dos",
      target: true,
      title: "Façade tachée : comment l'éviter ?",
      intro: "Quelques bons réflexes, avant et après la pose.",
      yes: [
        { text: "Protéger le rebord d'où tombent les fientes." },
        { text: "Nettoyer la façade après la pose, pas avant." },
        { text: "Vérifier les gouttières, souvent bouchées par les plumes." },
      ],
      no: [
        { text: "Repeindre sans avoir protégé le rebord." },
        { text: "Gratter les fientes à sec." },
        { text: "Poser des pics sur une partie du rebord seulement." },
      ],
    },
    {
      kind: "text",
      title: "Les fientes abîment la façade",
      paragraphs: [
        "Les fientes sont acides. Avec le temps, elles attaquent l'enduit, la pierre et les peintures, et laissent des traînées difficiles à enlever.",
        "Elles bouchent aussi les gouttières. L'eau déborde alors le long du mur et l'humidité s'installe.",
      ],
      aside: { icon: Droplets, title: "Gouttières bouchées ?", text: "Je vous signale celles qui sont pleines de fientes et de plumes." },
    },
    {
      kind: "list",
      title: "Maison de cheminot ou bâtiment ancien : les points faibles",
      intro: "Les mêmes endroits reviennent souvent.",
      items: [
        { title: "La corniche", text: "le perchoir préféré des pigeons." },
        { title: "Les appuis de fenêtre", text: "larges et souvent en pierre." },
        { title: "Les lucarnes", text: "une entrée facile vers le grenier." },
        { title: "Les dépendances", text: "garages et ateliers mal fermés." },
      ],
    },
  ],
  call: {
    title: "Des pigeons à Chalindrey ?",
    text: "Envoyez-moi une photo de la façade tachée : je vous dis d'où viennent les fientes et comment les arrêter.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Chalindrey ?", answer: "Il dépend de la longueur à protéger, du dispositif, de la hauteur et de l'accès. Le devis est gratuit." },
    { question: "Faut-il nettoyer la façade avant la pose ?", answer: "Non, mieux vaut d'abord protéger le rebord. Sinon les pigeons la salissent de nouveau." },
    { question: "Pouvez-vous protéger un bâtiment près des voies ?", answer: "Pour un bâtiment privé, oui. Pour les installations ferroviaires, c'est à la SNCF de décider." },
    { question: "Les pics se voient-ils ?", answer: "Ils sont fins et se remarquent peu d'en bas. Les fils tendus sont encore plus discrets." },
    { question: "Les dispositifs tuent-ils les pigeons ?", answer: "Non. Ils les empêchent de se poser, sans les blesser." },
    { question: "Intervenez-vous autour de Chalindrey ?", answer: "Oui : Culmont, Torcenay, Le Pailly, Noidant-Chatenoy, Violot, Les Loges, Chaudenay, Saint-Vallier-sur-Marne, Heuilley-le-Grand et tout le secteur. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je me déplace à Chalindrey et dans tout le sud de la Haute-Marne.",
    links: [
      { label: "Dépigeonnage Langres", to: "/depigeonnisation-langres" },
      { label: "Dépigeonnage Bourbonne-les-Bains", to: "/depigeonnisation-bourbonne-les-bains" },
      { label: "Dépigeonnage Nogent", to: "/depigeonnisation-nogent" },
      { label: "Dépigeonnage Chaumont", to: "/depigeonnisation-chaumont" },
    ],
    also: "Un autre nuisible à Chalindrey ?",
    note: (
      <>
        Des guêpes sous le toit ? Voyez la page{" "}<Link to="/guepes-frelons-chalindrey" className={textLink}>nid de guêpes à Chalindrey</Link>.
      </>
    ),
  },
};

const DepigeonnisationChalindrey = () => <RodentTownPage town={town} />;

export default DepigeonnisationChalindrey;
