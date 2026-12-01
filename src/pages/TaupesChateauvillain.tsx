import { Link } from "react-router-dom";
import { Castle, Clock, Droplets, Eye, Fence, FileText, Home, Landmark, Route, Trees } from "lucide-react";
import heroImage from "@/assets/taupe-sortie.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Châteauvillain",
  postalCode: "52120",
  region: "Haute-Marne",
  slug: "/taupes-chateauvillain",
  title: "Taupier à Châteauvillain (52) : piégeage de taupes",
  description:
    "Des taupes sous votre pelouse à Châteauvillain ? On repère les galeries et on pose les pièges, sans produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Bourg, vallée de l'Aujon et lisière de forêt",
    text: "Des taupinières dans le jardin, juste à côté de la forêt ? Je piège celles qui sont chez vous et je vous aide à surveiller la lisière.",
    highlight: "Pièges mécaniques, rien dans le sol",
    signsLabel: "En lisière de forêt : pourquoi les taupes reviennent",
    image: heroImage,
    imageAlt: "Taupe sortant de terre, ses grandes pattes avant bien visibles",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["fontanive", "jc", "yerli"],
  why: {
    title: "Pourquoi les taupes s'installent-elles à Châteauvillain ?",
    intro: "Entourée par la grande forêt et traversée par l'Aujon, Châteauvillain a des jardins collés à la nature. Les taupes n'ont qu'à traverser.",
    items: [
      { icon: Trees, title: "La forêt tout autour", text: "une réserve de taupes aux portes des jardins." },
      { icon: Droplets, title: "La vallée de l'Aujon", text: "des prés et jardins frais en fond de vallée." },
      { icon: Castle, title: "Des jardins clos de murs", text: "de vieux murs qui gardent une terre souple et humide." },
      { icon: Home, title: "Des pavillons récents", text: "à l'entrée du bourg, des pelouses neuves sur une terre légère." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Châteauvillain ?",
    intro: "Quand le jardin touche un bois ou un pré, on ne peut pas empêcher toutes les taupes d'arriver. On peut attraper celles qui s'installent chez vous, vite et sans produit.",
    steps: [
      { title: "Je trouve d'où elles arrivent", text: "Je repère la limite par laquelle les galeries entrent : lisière, haie, mur ou pré." },
      { title: "Je piège dans le jardin", text: "Des pièges mécaniques dans les galeries actives, chez vous uniquement." },
      { title: "Je vous montre quoi surveiller", text: "Après le dernier contrôle, je vous indique la zone à observer pour réagir vite." },
    ],
    after: (
      <>
        Plus de conseils pour vivre avec un jardin en bord de nature sur la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Des remparts à la forêt, voici où je piège le plus à Châteauvillain.",
    items: [
      { icon: Castle, title: "Les remparts", text: "jardins clos derrière les maisons anciennes." },
      { icon: Landmark, title: "La tour Saint-Marc et l'Auditoire", text: "petits jardins de bourg et cours." },
      { icon: Trees, title: "La Porte Madame et le Parc aux Daims", text: "grandes pelouses en bord de parc." },
      { icon: Droplets, title: "La boucle de l'Aujon", text: "jardins et prés humides en fond de vallée." },
      { icon: Home, title: "Les pavillons à l'entrée du bourg", text: "pelouses récentes et potagers." },
      { icon: Fence, title: "En lisière de la forêt", text: "maisons isolées et grands terrains." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, de l'étendue des galeries et du nombre de contrôles.",
      "Après la visite, vous avez le prix exact et le nombre de passages par écrit, avant de vous engager.",
    ],
    aside: { icon: FileText, title: "Le prix avant tout", text: "Devis gratuit, déplacement annoncé à l'appel, paiement à la fin." },
  },
  local: [
    {
      kind: "cards",
      target: true,
      title: "En lisière de forêt : pourquoi les taupes reviennent",
      intro: "Un jardin au bord du bois n'est jamais à l'abri. Voici ce qui se passe, et ce qu'on peut faire.",
      items: [
        { icon: Trees, title: "Une réserve à côté", text: "le bois et les prés abritent d'autres taupes, prêtes à occuper une galerie libre." },
        { icon: Route, title: "Des galeries qui restent", text: "après le piégeage, les anciennes galeries vides attirent les nouvelles venues." },
        { icon: Eye, title: "Une limite à surveiller", text: "les nouveaux monticules apparaissent toujours du même côté." },
        { icon: Clock, title: "Réagir vite", text: "une taupe qui arrive se piège en peu de temps : n'attendez pas qu'elle s'installe." },
      ],
    },
    {
      kind: "text",
      title: "Jardins clos de murs anciens",
      paragraphs: [
        "Derrière les vieux murs du bourg, la terre reste souple et fraîche. Une taupe qui y entre peut retourner un jardin entier en quelques semaines, sans que la rue ne voie rien.",
        "Dans ces jardins, je pose les pièges le long des murs, là où la taupe circule, sans toucher aux pieds de mur fragiles.",
      ],
      aside: { icon: Castle, title: "Un mur fragile ?", text: "Montrez-le-moi en arrivant : je pose à bonne distance." },
    },
    {
      kind: "dos",
      title: "Après le piégeage : garder l'avantage",
      intro: "Les bons réflexes pour qu'une nouvelle taupe ne s'installe pas.",
      yes: [
        { text: "Surveillez la limite côté bois ou pré." },
        { text: "Appelez dès la première taupinière fraîche." },
        { text: "Étalez la terre des anciens monticules sur la pelouse." },
        { text: "Gardez la pelouse tondue près de la lisière." },
      ],
      no: [
        { text: "Laisser un nouveau réseau s'étendre tout l'hiver." },
        { text: "Verser des produits pour « protéger » le jardin." },
        { text: "Compter sur des répulsifs à planter." },
        { text: "Combler les galeries au ciment ou au gravier." },
      ],
    },
  ],
  call: {
    title: "Des taupes à Châteauvillain ?",
    text: "Dites-moi la surface du jardin et ce qui le borde : je vous propose une date.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un taupier à Châteauvillain ?", answer: "Il est fixé sur devis gratuit, selon la surface, les galeries et les contrôles. Vous le connaissez avant le premier piège." },
    { question: "Mon jardin touche la forêt : les taupes vont-elles revenir ?", answer: "C'est possible, la forêt en abrite d'autres. En surveillant la limite et en appelant dès les premiers monticules, le problème reste petit." },
    { question: "Piégez-vous dans le bois ?", answer: "Non, uniquement sur votre terrain. Pour les espaces publics ou forestiers, il faut voir avec la commune ou le propriétaire." },
    { question: "Les répulsifs à planter servent-ils à quelque chose ?", answer: "Très peu : au mieux, la taupe se décale de quelques mètres. Le piégeage reste la méthode qui marche." },
    { question: "Intervenez-vous autour de Châteauvillain ?", answer: "Oui : Orges, Pont-la-Ville, Cour-l'Évêque, Coupray, Bricon, Blessonville, Braux-le-Châtel, Dinteville, Cirfontaines-en-Azois et tout l'ouest du département. Appelez le 07 65 25 67 92." },
  ],
  nearby: {
    intro: "De Châteauvillain à Arc-en-Barrois, je piège dans tout le sud-ouest du département.",
    links: [
      { label: "Taupier Arc-en-Barrois", to: "/taupes-arc-en-barrois" },
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
      { label: "Taupier Semoutiers-Montsaon", to: "/taupes-semoutiers-montsaon" },
      { label: "Taupier Bar-sur-Aube", to: "/taupes-bar-sur-aube" },
    ],
    also: "Aussi à Châteauvillain :",
    note: (
      <>
        Des rongeurs dans le gîte ou la grange ? Voyez la{" "}<Link to="/deratisation-chateauvillain" className={textLink}>dératisation à Châteauvillain</Link>.
      </>
    ),
  },
};

const TaupesChateauvillain = () => <RodentTownPage town={town} />;

export default TaupesChateauvillain;
