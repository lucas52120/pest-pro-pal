import { Link } from "react-router-dom";
import { Building2, Church, FileText, Home, Landmark, Store, Train, Waves } from "lucide-react";
import heroImage from "@/assets/pigeons-rebord.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Vitry-le-François",
  postalCode: "51300",
  region: "Marne",
  slug: "/depigeonnisation-vitry-le-francois",
  title: "Entreprise de dépigeonnage à Vitry-le-François (51)",
  description:
    "Fientes sur le balcon à Vitry-le-François ? On éloigne les pigeons de vos façades et toitures, sans les tuer. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Immeubles, balcons et maisons",
    text: "Des fientes sur le balcon ou des pigeons sur le toit de l'immeuble ? À Vitry-le-François, je protège les logements et les bâtiments, sans tuer les oiseaux.",
    highlight: "Balcons, toits et façades d'immeubles",
    signsLabel: "Les pigeons et les immeubles de la reconstruction",
    image: heroImage,
    imageAlt: "Deux pigeons posés sur le rebord d'une fenêtre ancienne",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["mathieu", "yerli", "coustillet"],
  why: {
    title: "Pourquoi les pigeons aiment-ils Vitry-le-François ?",
    intro: "Une ville rebâtie après la guerre, avec beaucoup d'immeubles, la Marne et les canaux : de quoi se poser et boire partout.",
    items: [
      { icon: Building2, title: "Des immeubles en série", text: "balcons, loggias et rebords identiques." },
      { icon: Waves, title: "La Marne, la Saulx et les canaux", text: "de l'eau tout autour." },
      { icon: Landmark, title: "La place d'Armes", text: "un grand espace, des passants et des miettes." },
      { icon: Church, title: "La collégiale", text: "des corniches hautes et calmes." },
    ],
  },
  how: {
    title: "Comment protéger un balcon des pigeons ?",
    intro: "Un balcon calme, avec des pots ou un meuble, c'est l'endroit rêvé pour un nid.",
    steps: [
      { title: "Je regarde le balcon et l'immeuble", text: "Si les balcons voisins sont aussi touchés, je vous le dis : protéger le vôtre seul peut suffire, ou pas." },
      { title: "Je pose un filet ou des pics", text: "Le filet ferme tout le balcon. Les pics ou les fils protègent la rambarde et les rebords." },
      { title: "Je nettoie si c'est prévu", text: "Nids vides, fientes et plumes, puis désinfection, si c'est au devis." },
    ],
    after: (
      <>
        Les méthodes sont détaillées sur la page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage</Link>.
      </>
    ),
  },
  where: {
    intro: "Voici les secteurs de Vitry-le-François où j'interviens le plus.",
    items: [
      { icon: Church, title: "Autour de la collégiale Notre-Dame", text: "façades, corniches et toits." },
      { icon: Landmark, title: "La place d'Armes", text: "immeubles, commerces et rebords." },
      { icon: Home, title: "Le Bas-Village", text: "maisons, granges et dépendances." },
      { icon: Waves, title: "Les bords de la Marne et de la Saulx", text: "maisons et immeubles près de l'eau." },
      { icon: Train, title: "Le secteur de la gare", text: "toits, auvents et bâtiments." },
      { icon: Store, title: "Les zones commerciales", text: "grands magasins et auvents." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du dispositif, de la hauteur et de l'accès. Un balcon au 4e étage peut demander du matériel en plus.",
      "Le devis est gratuit. Pour plusieurs balcons d'un même immeuble, je fais un seul devis.",
    ],
    aside: { icon: Building2, title: "Bailleur ou syndic ?", text: "Je peux chiffrer l'ensemble de l'immeuble." },
  },
  local: [
    {
      kind: "text",
      target: true,
      title: "Les pigeons et les immeubles de la reconstruction",
      paragraphs: [
        "Détruite en grande partie en 1940, Vitry-le-François a été reconstruite après la guerre. Beaucoup d'immeubles ont des façades régulières, avec des balcons et des rebords identiques.",
        "Pour les pigeons, chaque rebord est un perchoir. Chassés d'un balcon, ils vont sur celui d'à côté. C'est pourquoi je regarde toujours la façade entière avant de proposer une solution.",
      ],
      aside: { icon: Building2, title: "Toute la façade", text: "Un devis commun pour plusieurs logements évite que le problème change juste d'étage." },
    },
    {
      kind: "compare",
      title: "Balcon, rebord ou toit : le bon dispositif",
      intro: "Aucune de ces solutions ne tue les pigeons.",
      heads: ["L'endroit", "Ce que je pose"],
      rows: [
        { label: "Le balcon", left: "Les pigeons y nichent ou y dorment.", right: "Un filet qui ferme le balcon." },
        { label: "La rambarde", left: "Ils s'y posent et salissent le sol.", right: "Des pics ou des fils tendus." },
        { label: "Le toit de l'immeuble", left: "Ils s'y posent en groupe.", right: "Des fils, ou selon les cas un système électrique ou une répulsion laser." },
        { label: "Les panneaux solaires", left: "Ils nichent dessous.", right: "Un grillage tout autour." },
      ],
    },
    {
      kind: "list",
      title: "Locataire, propriétaire, syndic : qui fait quoi ?",
      intro: "Dans un immeuble, chacun a son rôle.",
      items: [
        { title: "Le locataire", text: "prévient le propriétaire ou le bailleur." },
        { title: "Le propriétaire", text: "peut faire protéger son balcon, selon le règlement de copropriété." },
        { title: "Le syndic", text: "s'occupe du toit, de la façade et des parties communes." },
        { title: "Le bailleur", text: "peut faire protéger plusieurs logements en une fois." },
      ],
    },
  ],
  call: {
    title: "Des pigeons à Vitry-le-François ?",
    text: "Envoyez-moi une photo de votre balcon ou de la façade : je vous dis ce que je peux poser.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Vitry-le-François ?", answer: "Il dépend de la surface, du dispositif, de la hauteur et de l'accès. Le devis est gratuit et vous le recevez avant la pose." },
    { question: "Vous intervenez à Vitry-le-François, dans la Marne ?", answer: "Oui, je me déplace à Vitry-le-François et dans les communes autour." },
    { question: "Mon voisin du dessus a des pigeons, que faire ?", answer: "Prévenez-le, ou prévenez le syndic. Si seul votre balcon est protégé, les pigeons restent au-dessus." },
    { question: "Le filet empêche-t-il de profiter du balcon ?", answer: "Non. Vous utilisez le balcon normalement : les pigeons ne peuvent juste plus y entrer." },
    { question: "Les pigeons sont-ils tués ?", answer: "Non. Filets, pics et fils les empêchent d'entrer ou de se poser, sans les blesser." },
    { question: "Intervenez-vous autour de Vitry-le-François ?", answer: "Oui : Frignicourt, Marolles, Blacy, Loisy-sur-Marne, Vitry-en-Perthois, Luxémont-et-Villotte, Saint-Quentin-les-Marais et les autres communes autour. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je me déplace à Vitry-le-François depuis la Haute-Marne voisine.",
    links: [
      { label: "Dépigeonnage Saint-Dizier", to: "/depigeonnisation-saint-dizier" },
      { label: "Dépigeonnage Montier-en-Der", to: "/depigeonnisation-montier-en-der" },
      { label: "Dépigeonnage Wassy", to: "/depigeonnisation-wassy" },
      { label: "Dépigeonnage Troyes", to: "/depigeonnisation-troyes" },
    ],
    also: "Un autre nuisible à Vitry-le-François ?",
    note: (
      <>
        Des rats plutôt que des pigeons ? Voyez la page{" "}<Link to="/deratisation" className={textLink}>dératisation</Link>.
      </>
    ),
  },
};

const DepigeonnisationVitryLeFrancois = () => <RodentTownPage town={town} />;

export default DepigeonnisationVitryLeFrancois;
