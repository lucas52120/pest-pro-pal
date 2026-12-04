import { Link } from "react-router-dom";
import { Building2, Camera, Factory, FileText, Home, Landmark, Package, Truck, Warehouse, Waves } from "lucide-react";
import heroImage from "@/assets/fourmis-hero.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "insects",
  city: "Saint-Dizier",
  postalCode: "52100",
  region: "Haute-Marne",
  slug: "/desinsectisation-saint-dizier",
  title: "Entreprise de désinsectisation à Saint-Dizier (52) | Devis gratuit",
  description:
    "Cafards, punaises de lit, fourmis ou mouches à Saint-Dizier ? Désinsectisation des appartements, maisons et entrepôts. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Immeubles, maisons, entrepôts et commerces",
    text: "Des cafards qui reviennent de chez le voisin, des fourmis dans la cuisine, des mouches dans l'entrepôt ? À Saint-Dizier, je traite tous les insectes, et je m'organise avec le bailleur quand tout l'immeuble est touché.",
    highlight: "Un devis par logement ou pour tout l'immeuble",
    signsLabel: "Quel insecte est-ce ? Les indices pour le savoir",
    image: heroImage,
    imageAlt: "Colonie de fourmis rassemblée sur une dalle en béton",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["hanuszek", "bromann", "coustillet"],
  why: {
    title: "Pourquoi les insectes se propagent-ils à Saint-Dizier ?",
    intro: "Dans une grande ville, un insecte trouve vite de nouveaux endroits où s'installer.",
    items: [
      { icon: Building2, title: "Les grands immeubles", text: "au Vert-Bois, les logements partagent gaines et colonnes : un foyer touche vite plusieurs appartements." },
      { icon: Truck, title: "Les livraisons", text: "palettes, cartons et marchandises amènent insectes des denrées et blattes dans les entrepôts." },
      { icon: Waves, title: "La Marne et le canal", text: "près de l'eau, mouches et insectes volants sont plus nombreux l'été." },
      { icon: Package, title: "Les déménagements", text: "meubles d'occasion et cartons récupérés transportent cafards et punaises de lit." },
    ],
  },
  how: {
    title: "Comment se débarrasser des insectes à Saint-Dizier ?",
    intro: "Dans un immeuble ou un entrepôt, traiter un seul endroit ne suffit pas : il faut voir l'ensemble.",
    steps: [
      { title: "Je repère l'insecte et son chemin", text: "Je regarde le logement, mais aussi les gaines, le local poubelles ou la zone de stockage d'où il peut venir." },
      { title: "Je traite tout ce qui est touché", text: "Plusieurs logements le même jour, ou toute une zone de stockage, pour que l'insecte ne change pas simplement de place." },
      { title: "Je contrôle et je conseille", text: "Un second passage quand les œufs ont pu éclore, et les gestes à garder pour éviter le retour." },
    ],
    after: (
      <>
        Des cafards ou des punaises de lit ? Voyez les pages{" "}<Link to="/cafards-blattes-saint-dizier" className={textLink}>cafards à Saint-Dizier</Link> et{" "}<Link to="/punaises-de-lit-saint-dizier" className={textLink}>punaises de lit à Saint-Dizier</Link>.
      </>
    ),
  },
  where: {
    intro: "Voici les quartiers de Saint-Dizier où je traite le plus souvent les insectes.",
    items: [
      { icon: Building2, title: "Le Vert-Bois", text: "grands immeubles : cafards et punaises de lit qui passent d'un appartement à l'autre." },
      { icon: Landmark, title: "Le centre-ville", text: "logements au-dessus des commerces : mouches, blattes et mites alimentaires." },
      { icon: Home, title: "La Noue et Gigny", text: "maisons et pavillons : fourmis, puces et punaises des champs à l'automne." },
      { icon: Factory, title: "Marnaval", text: "ateliers et bâtiments industriels : mouches et insectes des réserves." },
      { icon: Warehouse, title: "Les zones d'activités", text: "entrepôts et quais : insectes des denrées arrivés avec les palettes." },
      { icon: Waves, title: "Les bords de la Marne et du canal", text: "maisons proches de l'eau : insectes volants et pièces humides." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de l'insecte, du nombre de logements ou de la surface à traiter, et du nombre de passages.",
      "Pour un bailleur, un syndic ou une entreprise, je peux chiffrer plusieurs logements ou plusieurs bâtiments dans le même devis, gratuit et écrit.",
    ],
    aside: { icon: Building2, title: "Tout un immeuble ?", text: "Un devis commun permet de traiter les logements touchés le même jour." },
  },
  local: [
    {
      kind: "list",
      target: true,
      title: "Quel insecte avez-vous à Saint-Dizier ?",
      intro: "Le bon traitement commence par le bon nom.",
      items: [
        { title: "Des insectes bruns dans la cuisine, la nuit", text: "des blattes, souvent venues d'un logement voisin." },
        { title: "Des piqûres au réveil", text: "plutôt des punaises de lit : cherchez de petits points noirs sur le matelas." },
        { title: "Des fourmis le long des plinthes", text: "une colonie installée dans un mur ou sous la dalle." },
        { title: "Des mouches qui reviennent sans cesse", text: "un lieu de ponte à trouver : poubelles, siphons, déchets." },
        { title: "Des piqûres aux chevilles", text: "souvent des puces, surtout s'il y a un animal." },
      ],
      aside: { icon: Camera, title: "Une photo aide beaucoup", text: "Prise de près, elle me permet de préparer le bon traitement avant de venir." },
    },
    {
      kind: "text",
      title: "Entrepôts et zones d'activités : les insectes des denrées",
      paragraphs: [
        "Dans un entrepôt ou une plateforme logistique, le tribolium, les charançons et les mites alimentaires arrivent souvent avec une palette. Ils passent ensuite d'un lot à l'autre si personne ne les repère.",
        "Je traite les zones de stockage touchées et je vous indique quoi surveiller à la réception des marchandises, pour repérer une nouvelle arrivée avant qu'elle ne s'étende.",
      ],
      aside: { icon: Warehouse, title: "Une entreprise ?", text: (
        <>
          Voyez la page{" "}<Link to="/deratisation-entreprises" className={textLink}>entreprises et entrepôts</Link> : rongeurs et insectes peuvent être suivis ensemble.
        </>
      ) },
    },
    {
      kind: "levels",
      title: "À chaque saison son insecte",
      intro: "À Saint-Dizier, les appels changent avec les mois.",
      items: [
        { title: "Au printemps", text: "les fourmis sortent et cherchent de quoi manger dans les cuisines." },
        { title: "En été", text: "les mouches se multiplient autour des poubelles et des locaux à déchets, et les puces profitent de la chaleur." },
        { title: "À l'automne", text: "les punaises des champs entrent pour hiverner, derrière les volets et dans les combles." },
        { title: "En hiver", text: "les blattes et les punaises de lit restent actives dans les logements chauffés." },
      ],
    },
  ],
  call: {
    title: "Des insectes chez vous à Saint-Dizier ?",
    text: "Dites-moi ce que vous voyez et combien de logements sont touchés : on organise le traitement ensemble.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'une désinsectisation à Saint-Dizier ?", answer: "Il dépend de l'insecte, de la surface, du nombre de logements et de passages. Le devis est gratuit, écrit, et peut couvrir plusieurs logements à la fois." },
    { question: "Mon voisin a des cafards : vont-ils venir chez moi ?", answer: "C'est possible, par les gaines et les colonnes d'eau. Prévenez le bailleur ou le syndic : le mieux est de traiter les logements touchés en même temps." },
    { question: "Traitez-vous les entrepôts et les locaux professionnels ?", answer: "Oui : entrepôts, ateliers, commerces, restaurants et bureaux. Je m'organise pour ne pas gêner votre activité et je laisse un compte rendu écrit." },
    { question: "Les fourmis reviennent chaque printemps : que faire ?", answer: "Le nid est souvent dehors ou dans un mur. Un appât professionnel bien placé est rapporté par les ouvrières jusqu'au nid. Il faut ensuite boucher leurs points d'entrée." },
    { question: "Je suis locataire au Vert-Bois : qui paie le traitement ?", answer: "Le logement loué doit être exempt de nuisibles. Prévenez votre bailleur par écrit dès les premiers signes : c'est lui qui peut organiser le traitement de tout l'immeuble." },
    { question: "Intervenez-vous autour de Saint-Dizier ?", answer: "Oui : Bettancourt-la-Ferrée, Chancenay, Valcourt, Hallignicourt, Perthes, Villiers-en-Lieu, Eurville-Bienville, Chamouilley, Roches-sur-Marne et les autres communes. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Basé près de Chaumont, je viens à Saint-Dizier et dans tout le nord de la Haute-Marne.",
    links: [
      { label: "Désinsectisation Chaumont", to: "/desinsectisation-chaumont" },
      { label: "Désinsectisation Langres", to: "/desinsectisation-langres" },
      { label: "Désinsectisation Haute-Marne", to: "/desinsectisation" },
    ],
    also: "Un autre nuisible à Saint-Dizier ?",
    note: (
      <>
        Des pigeons sur le balcon plutôt que des insectes ? Voyez la page{" "}<Link to="/depigeonnisation-saint-dizier" className={textLink}>dépigeonnage à Saint-Dizier</Link>.
      </>
    ),
  },
};

const DesinsectisationSaintDizier = () => <RodentTownPage town={town} />;

export default DesinsectisationSaintDizier;
