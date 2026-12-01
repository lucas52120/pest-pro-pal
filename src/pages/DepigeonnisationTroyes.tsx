import { Link } from "react-router-dom";
import { Building2, Church, FileText, Landmark, Store, Utensils, Waves } from "lucide-react";
import heroImage from "@/assets/pigeon-hero.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Troyes",
  postalCode: "10000",
  region: "Aube",
  slug: "/depigeonnisation-troyes",
  title: "Entreprise de dépigeonnage à Troyes (10) | Devis gratuit",
  description:
    "Pigeons sur vos façades ou toits-terrasses à Troyes ? Particuliers et pros, on protège le bâtiment sans les tuer. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Façades, toits-terrasses et immeubles",
    text: "Des pigeons sur votre façade à pans de bois ou sur le toit-terrasse ? À Troyes, je protège les immeubles et les maisons, sans tuer les oiseaux.",
    highlight: "Particuliers, syndics et professionnels",
    signsLabel: "Pans de bois, immeuble ou toit-terrasse : quelle solution ?",
    image: heroImage,
    imageAlt: "Pigeon posé devant une lucarne, sur un toit de tuiles",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["jc", "fontanive", "muller"],
  why: {
    title: "Pourquoi tant de pigeons à Troyes ?",
    intro: "Une grande ville, beaucoup de monuments et de passants : les pigeons ont à manger et des façades partout.",
    items: [
      { icon: Landmark, title: "Les maisons à pans de bois", text: "poutres, encorbellements et recoins." },
      { icon: Church, title: "Les églises et la cathédrale", text: "clochers, corniches et sculptures." },
      { icon: Utensils, title: "Les rues piétonnes", text: "terrasses, miettes et pain donné." },
      { icon: Building2, title: "Les immeubles", text: "balcons et toits-terrasses." },
    ],
  },
  how: {
    title: "Comment se débarrasser des pigeons sur un immeuble ?",
    intro: "Dans un immeuble, les pigeons passent d'un balcon à l'autre. Il faut regarder l'ensemble, pas un seul logement.",
    steps: [
      { title: "Je fais le tour du bâtiment", text: "Balcons, toit, rebords : je repère tous les endroits occupés." },
      { title: "Je propose une solution par zone", text: "Filet pour les balcons, pics ou fils pour les rebords, protection du toit-terrasse." },
      { title: "Je pose et je contrôle", text: "Après la pose, je vérifie que les pigeons ne se sont pas reportés ailleurs sur l'immeuble." },
    ],
    after: (
      <>
        Vous êtes syndic ? Voyez aussi la page{" "}<Link to="/deratisation-coproprietes" className={textLink}>copropriétés et syndics</Link>. Les méthodes sont sur la page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage</Link>.
      </>
    ),
  },
  where: {
    intro: "Voici les secteurs de Troyes où j'interviens le plus.",
    items: [
      { icon: Church, title: "Autour de la cathédrale Saint-Pierre-et-Saint-Paul", text: "façades anciennes et corniches." },
      { icon: Landmark, title: "La rue Champeaux", text: "maisons à pans de bois et enseignes." },
      { icon: Church, title: "Le quartier de la basilique Saint-Urbain", text: "toits, rebords et cours intérieures." },
      { icon: Waves, title: "Les bords de la Seine", text: "immeubles, balcons et quais." },
      { icon: Store, title: "Les zones commerciales", text: "grands magasins, auvents et toits plats." },
      { icon: Building2, title: "Les quartiers d'immeubles", text: "balcons, loggias et toits-terrasses." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du dispositif, de la hauteur et de l'accès. Pour un immeuble, il faut souvent une nacelle ou un accès au toit.",
      "Le devis est gratuit et donne le prix total. Vous savez tout avant de vous engager.",
    ],
    aside: { icon: Building2, title: "Une copropriété ?", text: "Je peux chiffrer l'ensemble de l'immeuble pour l'assemblée générale." },
  },
  local: [
    {
      kind: "compare",
      target: true,
      title: "Pans de bois, immeuble ou toit-terrasse : quelle solution ?",
      intro: "Chaque bâtiment a sa réponse. Aucune ne tue les pigeons.",
      heads: ["Le bâtiment", "Ce que je pose"],
      rows: [
        { label: "Une maison à pans de bois", left: "Les pigeons se posent sur les poutres et les encorbellements.", right: "Des fils tendus ou des pics discrets, fixés sans abîmer le bois ancien." },
        { label: "Un balcon d'immeuble", left: "Ils nichent dans les coins.", right: "Un filet qui ferme le balcon." },
        { label: "Un toit-terrasse", left: "Ils s'y posent en groupe.", right: "Des fils sur les rebords du toit, ou selon les cas un système électrique ou une répulsion laser." },
        { label: "Un commerce", left: "Ils salissent l'enseigne et l'entrée.", right: "Des pics ou des fils sur l'enseigne et les rebords." },
      ],
    },
    {
      kind: "text",
      title: "Centre ancien : des règles à respecter",
      paragraphs: [
        "Le centre de Troyes compte beaucoup de bâtiments anciens et protégés. Avant de fixer quoi que ce soit sur une façade, il faut parfois une autorisation.",
        "Je vous dis dès la visite si c'est le cas, et je choisis des dispositifs discrets qui marquent le moins possible la façade.",
      ],
      aside: { icon: Landmark, title: "Façade protégée ?", text: "Renseignez-vous auprès de la mairie : je vous donne le détail du dispositif pour la demande." },
    },
    {
      kind: "list",
      title: "Syndics : préparer la décision",
      intro: "Pour que l'assemblée puisse voter, quelques éléments aident.",
      items: [
        { title: "Des photos", text: "des balcons et du toit, prises de loin." },
        { title: "Le nombre de logements touchés", text: "pour savoir s'il faut traiter tout l'immeuble." },
        { title: "L'accès au toit", text: "clés, trappe ou échelle." },
        { title: "Le vote en assemblée", text: "pour les parties communes et la façade." },
      ],
    },
  ],
  call: {
    title: "Des pigeons à Troyes ?",
    text: "Maison, immeuble ou commerce : envoyez-moi quelques photos et je vous dis quelle protection convient.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Troyes ?", answer: "Il dépend de la surface, du dispositif, de la hauteur et de l'accès. Le devis est gratuit et vous le recevez avant toute pose." },
    { question: "Vous intervenez à Troyes, dans l'Aube ?", answer: "Oui. Je suis basé en Haute-Marne et je me déplace à Troyes et dans l'agglomération." },
    { question: "Peut-on protéger une maison à pans de bois ?", answer: "Oui, avec des fixations adaptées au bois ancien. Si la façade est protégée, une autorisation peut être nécessaire." },
    { question: "Faut-il traiter tout l'immeuble ?", answer: "Souvent, oui : si un seul balcon est protégé, les pigeons vont sur celui d'à côté." },
    { question: "Les dispositifs tuent-ils les oiseaux ?", answer: "Non. Pics, fils et filets les empêchent de se poser ou d'entrer, sans les blesser." },
    { question: "Intervenez-vous autour de Troyes ?", answer: "Oui : Sainte-Savine, Saint-André-les-Vergers, La Chapelle-Saint-Luc, Pont-Sainte-Marie, Saint-Julien-les-Villas, Rosières-près-Troyes et toute l'agglomération. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Basé en Haute-Marne, je me déplace jusqu'à Troyes et dans l'Aube.",
    links: [
      { label: "Dépigeonnage Bar-sur-Aube", to: "/depigeonnisation-bar-sur-aube" },
      { label: "Dépigeonnage Chaumont", to: "/depigeonnisation-chaumont" },
      { label: "Dépigeonnage Vitry-le-François", to: "/depigeonnisation-vitry-le-francois" },
      { label: "Dépigeonnage Saint-Dizier", to: "/depigeonnisation-saint-dizier" },
    ],
    also: "Un autre nuisible à Troyes ?",
    note: (
      <>
        Des rats plutôt que des pigeons ? Voyez la page{" "}<Link to="/deratisation-troyes" className={textLink}>dératisation à Troyes</Link>.
      </>
    ),
  },
};

const DepigeonnisationTroyes = () => <RodentTownPage town={town} />;

export default DepigeonnisationTroyes;
