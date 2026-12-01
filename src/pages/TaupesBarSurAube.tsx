import { Link } from "react-router-dom";
import { Church, Droplets, FileText, Grape, Home, Landmark, Mountain, Sprout, Trees } from "lucide-react";
import heroImage from "@/assets/taupe-sortie.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Bar-sur-Aube",
  postalCode: "10200",
  region: "Aube",
  slug: "/taupes-bar-sur-aube",
  title: "Taupier à Bar-sur-Aube (10) : piégeage de taupes",
  description:
    "Vous avez des taupes dans le jardin à Bar-sur-Aube ? Un piégeur agréé se déplace, sans produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Ville, coteaux et villages de la Côte des Bar",
    text: "Des taupinières dans le jardin ou au pied des vignes ? Je viens de Haute-Marne voisine et je piège la taupe, sans produit.",
    highlight: "Jour de pose et de contrôle fixés avec vous",
    signsLabel: "Vignes et coteaux : la taupe aussi",
    image: heroImage,
    imageAlt: "Taupe sortant de terre, ses grandes pattes avant bien visibles",
    imageClassName: "max-lg:brightness-75",
    area: "Entreprise de la Haute-Marne voisine, à une quarantaine de kilomètres",
  },
  reviews: ["yerli", "fontanive", "mathieu"],
  why: {
    title: "Pourquoi les taupes s'installent-elles autour de Bar-sur-Aube ?",
    intro: "Entre la vallée de l'Aube, les coteaux de vigne et les jardins de la ville, les taupes trouvent des terres très variées.",
    items: [
      { icon: Droplets, title: "La vallée de l'Aube", text: "des prés et jardins frais en fond de vallée." },
      { icon: Grape, title: "Les coteaux", text: "des terres travaillées entre les rangs et en bas des parcelles." },
      { icon: Home, title: "Des jardins de ville", text: "derrière les maisons, souvent clos de murs." },
      { icon: Sprout, title: "Les villages autour", text: "Proverville, Fontaine, Ailleville : prés et vergers." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Bar-sur-Aube ?",
    intro: "Comme je viens de la Haute-Marne voisine, on fixe ensemble le jour de la pose et ceux des contrôles. La méthode, elle, ne change pas.",
    steps: [
      { title: "Je repère les galeries actives", text: "Terre fraîche, alignements, bordures : je trouve le passage de la taupe." },
      { title: "Je pose les pièges", text: "Des pièges mécaniques, sans produit, signalés et à l'écart des passages." },
      { title: "Je contrôle aux dates prévues", text: "Je relève, je déplace si besoin, et je retire tout à la fin." },
    ],
    after: (
      <>
        Pour en savoir plus sur les taupes, voyez la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "De la ville aux villages de vigne, voici où je piège le plus.",
    items: [
      { icon: Church, title: "Saint-Pierre et son halloy", text: "jardins du centre ancien." },
      { icon: Landmark, title: "Saint-Maclou", text: "maisons et jardins clos." },
      { icon: Home, title: "La Gravière, Mathaux, les Chevillottes", text: "pavillons, pelouses et potagers." },
      { icon: Mountain, title: "Vers la colline Sainte-Germaine", text: "jardins en pente et prés." },
      { icon: Grape, title: "Les villages de vignes", text: "jardins de vignerons et bas de parcelles." },
      { icon: Trees, title: "Proverville, Fontaine, Ailleville", text: "vergers et grands terrains." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, des galeries actives et du nombre de contrôles. Le déplacement depuis la Haute-Marne vous est annoncé dès l'appel.",
      "Après la visite, vous recevez le prix exact et le calendrier des passages.",
    ],
    aside: { icon: FileText, title: "Pas de surprise", text: "Déplacement annoncé, devis gratuit, paiement à la fin." },
  },
  local: [
    {
      kind: "text",
      target: true,
      title: "Vignes et coteaux : la taupe aussi",
      paragraphs: [
        "Entre les rangs et en bas des parcelles, la terre travaillée attire les taupes. Leurs monticules gênent le passage des engins et remontent de la terre sur l'herbe.",
        "Je pose les pièges dans les galeries actives, sans aucun produit, en tenant compte des passages de tracteur et des vendanges.",
      ],
      aside: { icon: Grape, title: "Un domaine ou une cave ?", text: (
        <>
          Voyez aussi la page{" "}<Link to="/deratisation-agricole" className={textLink}>dératisation agricole et viticole</Link>.
        </>
      ) },
    },
    {
      kind: "list",
      title: "Maisons de la vieille ville et jardins clos",
      intro: "Derrière les murs du centre, un petit jardin peut vite être retourné.",
      items: [
        { title: "Un accès", text: "dites-moi comment entrer dans le jardin si la maison est fermée." },
        { title: "Les murs", text: "je pose à distance des pieds de mur fragiles." },
        { title: "Le calendrier", text: "on fixe ensemble le jour de pose et les contrôles." },
      ],
    },
    {
      kind: "dos",
      title: "Avant ma venue",
      intro: "Comme je viens de la Haute-Marne, une bonne préparation compte encore plus.",
      yes: [
        { text: "Laissez les monticules frais : ils me guident." },
        { text: "Envoyez-moi quelques photos du jardin avant le rendez-vous." },
        { text: "Signalez les tuyaux et câbles enterrés." },
        { text: "Prévoyez qui m'ouvre si vous n'êtes pas là." },
      ],
      no: [
        { text: "Tout aplatir avant ma visite." },
        { text: "Inonder les galeries." },
        { text: "Verser des produits dans les trous." },
        { text: "Déplacer les pièges entre deux contrôles." },
      ],
    },
  ],
  call: {
    title: "Des taupes à Bar-sur-Aube ?",
    text: "Envoyez-moi une photo du jardin et dites-moi sa surface : on fixe le jour de la pose.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Venez-vous vraiment de Haute-Marne pour des taupes ?", answer: "Oui, Bar-sur-Aube est à une quarantaine de kilomètres. On fixe ensemble le jour de pose et ceux des contrôles, et le déplacement est annoncé à l'appel." },
    { question: "Combien coûte un taupier à Bar-sur-Aube ?", answer: "C'est sur devis gratuit : le prix dépend de la surface, des galeries et des contrôles, déplacement compris." },
    { question: "Piégez-vous dans les vignes ?", answer: "Oui, en tenant compte des passages d'engins et des vendanges. Les pièges sont posés dans la galerie, sans produit." },
    { question: "Faut-il être présent ?", answer: "Non, si j'ai un accès au jardin. Je vous préviens après chaque contrôle." },
    { question: "Quelles communes autour de Bar-sur-Aube ?", answer: "Proverville, Fontaine, Bayel, Arsonval, Baroville, Couvignon, Colombé-le-Sec, Ailleville et, côté Haute-Marne, Colombey-les-Deux-Églises ou Châteauvillain. Mon numéro : 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Depuis la Haute-Marne voisine, je piège jusqu'à la Côte des Bar.",
    links: [
      { label: "Taupier Châteauvillain", to: "/taupes-chateauvillain" },
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
      { label: "Taupier Arc-en-Barrois", to: "/taupes-arc-en-barrois" },
      { label: "Taupier Semoutiers-Montsaon", to: "/taupes-semoutiers-montsaon" },
    ],
    also: "Aussi à Bar-sur-Aube :",
    note: (
      <>
        Des rongeurs dans la maison ? Voyez la{" "}<Link to="/deratisation-bar-sur-aube" className={textLink}>dératisation à Bar-sur-Aube</Link>.
      </>
    ),
  },
};

const TaupesBarSurAube = () => <RodentTownPage town={town} />;

export default TaupesBarSurAube;
