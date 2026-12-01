import { Link } from "react-router-dom";
import { Calendar, Church, Factory, FileText, MapPin, Store, Tractor, Waves, Wheat } from "lucide-react";
import heroImage from "@/assets/pigeons-toit.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Wassy",
  postalCode: "52130",
  region: "Haute-Marne",
  slug: "/depigeonnisation-wassy",
  title: "Entreprise de dépigeonnage à Wassy (52) | Devis gratuit",
  description:
    "Des pigeons dans votre charpente ou sous votre corniche à Wassy ? On leur bloque l'accès, sans les tuer. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Charpentes, corniches et maisons",
    text: "Des pigeons dans la charpente ou sous la corniche ? À Wassy, je ferme leurs accès et je protège les rebords, sans leur faire de mal.",
    highlight: "Je ne ferme un accès que quand le lieu est vide",
    signsLabel: "Les pigeons entrent dans la charpente : comment faire ?",
    image: heroImage,
    imageAlt: "Pigeons posés sur une lucarne et le bord d'un toit",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["yerli", "muller", "soucelier"],
  why: {
    title: "Pourquoi les pigeons s'installent-ils à Wassy ?",
    intro: "Une ville de caractère, d'anciens ateliers et la Blaise : beaucoup d'endroits calmes et abrités.",
    items: [
      { icon: Factory, title: "D'anciens ateliers", text: "grands volumes, vitres cassées et toits ouverts." },
      { icon: Church, title: "La collégiale", text: "un clocher haut et des corniches de pierre." },
      { icon: Waves, title: "La Blaise", text: "de l'eau à deux pas." },
      { icon: Wheat, title: "Les champs autour", text: "des graines à portée d'aile." },
    ],
  },
  how: {
    title: "Comment chasser les pigeons d'une charpente ?",
    intro: "Une charpente occupée ne se ferme pas du jour au lendemain. Il faut le faire dans le bon ordre.",
    steps: [
      { title: "Je repère les entrées", text: "Tuiles manquantes, trous sous le toit, fenêtres cassées : je note tout." },
      { title: "Je vérifie qu'il n'y a pas de jeunes", text: "On ne ferme jamais un accès avec des oiseaux, des œufs ou des jeunes à l'intérieur." },
      { title: "Je ferme et je protège", text: "Grillage ou filet sur les entrées, pics ou fils sur les rebords qui restent." },
    ],
    after: (
      <>
        Selon l'espèce et la saison, il faut parfois attendre la fin de la nidification. Je vous le dis dès la visite. Plus d'infos sur la page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage</Link>.
      </>
    ),
  },
  where: {
    intro: "Voici les secteurs de Wassy où j'interviens le plus.",
    items: [
      { icon: Church, title: "Autour de la collégiale Notre-Dame", text: "façades, corniches et toits du centre." },
      { icon: Waves, title: "Les abords de la Blaise", text: "maisons, dépendances et gouttières." },
      { icon: Factory, title: "Les anciens ateliers", text: "grands bâtiments, charpentes et verrières." },
      { icon: Store, title: "Le centre-ville", text: "commerces, enseignes et rebords de vitrines." },
      { icon: MapPin, title: "Vers Montier-en-Der", text: "maisons et corps de ferme." },
      { icon: MapPin, title: "Vers Saint-Dizier", text: "pavillons, garages et hangars." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du dispositif, de la hauteur et de l'accès. Une grande charpente ne se chiffre pas comme un rebord de fenêtre.",
      "Le devis est gratuit. Si la fermeture doit attendre la fin de la nidification, je vous le dis avant de chiffrer.",
    ],
    aside: { icon: Calendar, title: "Le bon moment", text: "Je vous indique quand la pose est possible." },
  },
  local: [
    {
      kind: "levels",
      target: true,
      title: "Les pigeons entrent dans la charpente : comment faire ?",
      intro: "Voici l'ordre à suivre, pour n'enfermer aucun oiseau.",
      items: [
        { title: "Observer", text: "je regarde les allées et venues et je repère les nids." },
        { title: "Attendre si besoin", text: "s'il y a des œufs ou des jeunes, on attend qu'ils partent." },
        { title: "Fermer", text: "grillage ou filet sur toutes les entrées, le même jour." },
        { title: "Contrôler", text: "je vérifie qu'aucun passage n'a été oublié." },
      ],
    },
    {
      kind: "text",
      title: "Granges et dépendances autour de Wassy",
      paragraphs: [
        "Autour de Wassy, beaucoup de maisons ont une grange, un garage ou un hangar ouvert. Les pigeons y trouvent un abri sec et du grain.",
        "Dans ces bâtiments, un filet tendu sous la charpente est souvent la solution : il empêche les pigeons d'atteindre les poutres, sans gêner le passage en dessous.",
      ],
      aside: { icon: Tractor, title: "Un bâtiment agricole ?", text: (
        <>
          Pour les rongeurs, voyez aussi la page{" "}<Link to="/deratisation-agricole" className={textLink}>dératisation agricole</Link>.
        </>
      ) },
    },
    {
      kind: "dos",
      title: "Ce qu'il faut faire, et ce qu'il faut éviter",
      intro: "En attendant ma visite, quelques règles simples.",
      yes: [
        { text: "Me signaler les nids dès votre appel." },
        { text: "Garder les portes de la grange fermées quand c'est possible." },
        { text: "Ranger le grain dans des contenants fermés." },
      ],
      no: [
        { text: "Boucher les trous avec des oiseaux à l'intérieur." },
        { text: "Enlever vous-même un nid occupé." },
        { text: "Laisser les fientes s'accumuler sur le plancher." },
      ],
    },
  ],
  call: {
    title: "Des pigeons à Wassy ?",
    text: "Dites-moi par où ils entrent et s'il y a des nids : je vous explique dans quel ordre on procède.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Wassy ?", answer: "Il dépend de la surface, du dispositif, de la hauteur et de l'accès. Le devis est gratuit et précis." },
    { question: "Peut-on fermer une charpente au printemps ?", answer: "Pas s'il y a des nids occupés. Il faut parfois attendre que les jeunes soient partis. Je vous dis quand c'est possible." },
    { question: "Un filet dans une grange gêne-t-il le travail ?", answer: "Non, il est tendu sous la charpente. On circule normalement en dessous." },
    { question: "Les pigeons reviennent-ils après la fermeture ?", answer: "Si toutes les entrées sont fermées, ils cherchent ailleurs. C'est pour ça que je contrôle après la pose." },
    { question: "Tuez-vous les pigeons ?", answer: "Non. Je ferme les accès et j'empêche les oiseaux de se poser, sans les blesser." },
    { question: "Intervenez-vous autour de Wassy ?", answer: "Oui : Brousseval, Attancourt, Montreuil-sur-Blaise, Voillecomte, Louvemont, Valleret, Dommartin-le-Franc et les autres villages de la Blaise. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je me déplace à Wassy et dans toute la vallée de la Blaise.",
    links: [
      { label: "Dépigeonnage Saint-Dizier", to: "/depigeonnisation-saint-dizier" },
      { label: "Dépigeonnage Joinville", to: "/depigeonnisation-joinville" },
      { label: "Dépigeonnage Montier-en-Der", to: "/depigeonnisation-montier-en-der" },
      { label: "Dépigeonnage Chaumont", to: "/depigeonnisation-chaumont" },
    ],
    also: "Un autre nuisible à Wassy ?",
    note: (
      <>
        Des taupes dans le jardin ? Voyez la page{" "}<Link to="/taupes-wassy" className={textLink}>taupier à Wassy</Link>.
      </>
    ),
  },
};

const DepigeonnisationWassy = () => <RodentTownPage town={town} />;

export default DepigeonnisationWassy;
