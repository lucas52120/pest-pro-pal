import { Link } from "react-router-dom";
import { Building, Castle, Church, Fence, FileText, Home, Landmark, SprayCan, Trees, Waves } from "lucide-react";
import heroImage from "@/assets/pigeons-rebord.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Joinville",
  postalCode: "52300",
  region: "Haute-Marne",
  slug: "/depigeonnisation-joinville",
  title: "Entreprise de dépigeonnage à Joinville (52) | Devis gratuit",
  description:
    "Marre de nettoyer les fientes de pigeons à Joinville ? On protège balcons et toitures, sans leur faire de mal. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Centre ancien, quais et maisons",
    text: "Des pigeons sur les corniches ou dans le grenier ? À Joinville, je protège les façades anciennes et les maisons au bord de la Marne, sans tuer les oiseaux.",
    highlight: "Des fixations qui respectent les vieilles façades",
    signsLabel: "Balcon, corniche ou grenier : la bonne protection",
    image: heroImage,
    imageAlt: "Deux pigeons posés sur le rebord d'une fenêtre ancienne",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["rigny", "coustillet", "fontanive"],
  why: {
    title: "Pourquoi tant de pigeons à Joinville ?",
    intro: "Une petite ville ancienne, entre la colline et la Marne : beaucoup de recoins et peu de dérangement.",
    items: [
      { icon: Landmark, title: "Des façades anciennes", text: "corniches, appuis et pierres sculptées." },
      { icon: Waves, title: "La Marne et les quais", text: "de l'eau et des berges calmes." },
      { icon: Home, title: "Des greniers", text: "toits anciens et lucarnes qui laissent passer." },
      { icon: Trees, title: "La colline du château", text: "des arbres et des murs pour se percher." },
    ],
  },
  how: {
    title: "Comment protéger une corniche ou un grenier ?",
    intro: "Selon l'endroit, je ne pose pas la même chose. Mais dans tous les cas, je regarde d'abord.",
    steps: [
      { title: "Je vérifie s'il y a des nids", text: "Avant de fermer un grenier, je m'assure qu'aucun oiseau, œuf ou jeune n'est dedans." },
      { title: "Je protège les rebords", text: "Pics ou fils tendus sur les corniches et les appuis de fenêtre." },
      { title: "Je ferme les entrées", text: "Grillage ou filet sur les lucarnes et les trous du toit, une fois le grenier vide." },
    ],
    after: (
      <>
        Une question sur les méthodes ? Tout est sur la page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage</Link>.
      </>
    ),
  },
  where: {
    intro: "Voici les endroits de Joinville où les pigeons posent le plus de soucis.",
    items: [
      { icon: Church, title: "Autour de l'église Notre-Dame et de l'Auditoire", text: "façades anciennes et corniches." },
      { icon: Waves, title: "Le quai des Peceaux", text: "maisons au bord de l'eau, toits et gouttières." },
      { icon: Building, title: "Le quai des Mailles et le pont du Poncelot", text: "rebords, balcons et avancées de toit." },
      { icon: Castle, title: "Autour du château du Grand Jardin", text: "murs, toits et dépendances." },
      { icon: Trees, title: "Le pied de la colline", text: "maisons adossées, greniers et granges." },
      { icon: Home, title: "Les quartiers récents", text: "pavillons, cheminées et panneaux solaires." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du dispositif, de la hauteur et de l'accès. Une maison de ville serrée entre deux autres peut demander plus de matériel.",
      "Vous recevez un devis gratuit avant toute pose. Le nettoyage du grenier est chiffré à part, si vous le souhaitez.",
    ],
    aside: { icon: FileText, title: "Un devis clair", text: "Ce qui est posé, où, et pour quel prix." },
  },
  local: [
    {
      kind: "cards",
      target: true,
      title: "Balcon, corniche ou grenier : la bonne protection",
      intro: "Trois cas, trois réponses. Aucune ne tue les pigeons.",
      items: [
        { icon: Fence, title: "Le balcon", text: "un filet qui ferme le balcon, ou des pics sur la rambarde." },
        { icon: Landmark, title: "La corniche", text: "des pics ou des fils tendus, de couleur discrète." },
        { icon: Home, title: "Le grenier", text: "on ferme lucarnes et trous, une fois sûr qu'il est vide." },
      ],
    },
    {
      kind: "text",
      title: "Un grenier plein de fientes : attention",
      paragraphs: [
        "Quand des pigeons vivent dans un grenier depuis longtemps, les fientes s'accumulent sur le plancher et les poutres. Elles pèsent, elles sentent et elles abîment le bois.",
        "N'y montez pas sans masque et ne balayez pas à sec : la poussière peut rendre malade. Humidifiez d'abord, ou faites appel à un professionnel.",
      ],
      aside: { icon: SprayCan, title: "Nettoyage du grenier", text: "Sur demande : enlèvement des fientes et des nids vides, puis désinfection." },
    },
    {
      kind: "list",
      title: "Maison au bord de l'eau : les points à surveiller",
      intro: "Près de la Marne, certains endroits attirent plus les pigeons.",
      items: [
        { title: "Les gouttières", text: "bouchées par les fientes et les plumes, elles débordent." },
        { title: "Les avancées de toit", text: "un abri parfait contre la pluie." },
        { title: "Les dépendances", text: "garages et granges souvent ouverts." },
        { title: "Les volets toujours ouverts", text: "un perchoir tout trouvé au-dessus des fenêtres." },
      ],
    },
  ],
  call: {
    title: "Des pigeons à Joinville ?",
    text: "Grenier, corniche ou balcon : décrivez-moi l'endroit, et je vous dis ce que je peux poser.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Joinville ?", answer: "Il dépend de la surface, du dispositif, de la hauteur et de l'accès. Le devis est gratuit et donne le prix exact avant la pose." },
    { question: "Vous intervenez bien à Joinville en Haute-Marne ?", answer: "Oui, à Joinville (52300), au bord de la Marne. Pas à Joinville-le-Pont, en région parisienne." },
    { question: "Comment savoir si des pigeons nichent dans mon grenier ?", answer: "Roucoulements, allées et venues par une lucarne, brindilles et fientes sur le rebord. Dans le doute, je viens voir." },
    { question: "Peut-on poser des pics sur une façade ancienne ?", answer: "Souvent oui, avec des fixations adaptées. Si la façade a des règles particulières, je vous le dis avant." },
    { question: "Le nettoyage est-il compris ?", answer: "Seulement s'il est prévu au devis. Je vous le propose si le grenier ou le balcon est très sale." },
    { question: "Intervenez-vous autour de Joinville ?", answer: "Oui : Thonnance-lès-Joinville, Vecqueville, Rupt, Suzannecourt, Fronville, Gudmont-Villiers, Donjeux, Froncles et toute la vallée. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je me déplace à Joinville et dans toute la vallée de la Marne.",
    links: [
      { label: "Dépigeonnage Saint-Dizier", to: "/depigeonnisation-saint-dizier" },
      { label: "Dépigeonnage Wassy", to: "/depigeonnisation-wassy" },
      { label: "Dépigeonnage Chaumont", to: "/depigeonnisation-chaumont" },
      { label: "Dépigeonnage Montier-en-Der", to: "/depigeonnisation-montier-en-der" },
    ],
    also: "Un autre nuisible à Joinville ?",
    note: (
      <>
        Des guêpes sous le toit ? Voyez la page{" "}<Link to="/guepes-frelons-joinville" className={textLink}>nid de guêpes à Joinville</Link>.
      </>
    ),
  },
};

const DepigeonnisationJoinville = () => <RodentTownPage town={town} />;

export default DepigeonnisationJoinville;
