import { Link } from "react-router-dom";
import { CalendarDays, Castle, Church, Droplets, FileText, Home, Landmark, Sprout, Trees } from "lucide-react";
import heroImage from "@/assets/taupe-hero.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Arc-en-Barrois",
  postalCode: "52210",
  region: "Haute-Marne",
  slug: "/taupes-arc-en-barrois",
  title: "Taupier à Arc-en-Barrois (52) : piégeage de taupes",
  description:
    "Votre jardin d'Arc-en-Barrois est plein de taupinières ? Un taupier local s'en charge, sans produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Bourg, Aujon et forêt domaniale",
    text: "Vous revenez au printemps et le jardin est criblé de taupinières ? Je piège la taupe, même quand vous n'êtes pas là.",
    highlight: "Intervention possible en votre absence",
    signsLabel: "Résidence secondaire : retrouver un jardin net",
    image: heroImage,
    imageAlt: "Taupe en gros plan, pelage noir et grandes pattes roses",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["mathieu", "muller", "rigny"],
  why: {
    title: "Pourquoi les taupes s'installent-elles à Arc-en-Barrois ?",
    intro: "Au cœur de la forêt d'Arc et dans la vallée de l'Aujon, les jardins sont entourés de nature. Beaucoup de maisons ne sont occupées qu'une partie de l'année.",
    items: [
      { icon: Trees, title: "La forêt domaniale", text: "une immense réserve, juste au bout des jardins." },
      { icon: Droplets, title: "Les bords de l'Aujon", text: "des sols frais où les vers abondent." },
      { icon: Home, title: "Des maisons secondaires", text: "personne pour voir les premiers monticules pendant l'hiver." },
      { icon: Sprout, title: "Des prés en bordure", text: "autour de Cour-l'Évêque, Giey et Aubepierre." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Arc-en-Barrois ?",
    intro: "Que vous soyez sur place ou non, la méthode reste la même : piéger dans la galerie active, contrôler, et tout retirer à la fin.",
    steps: [
      { title: "Je fais le point sur le terrain", text: "Je cherche les galeries actives, même si les monticules datent de plusieurs semaines." },
      { title: "Je pose les pièges", text: "Des pièges mécaniques, sans produit, signalés pour ceux qui passent dans le jardin." },
      { title: "Je vous tiens au courant", text: "Après chaque contrôle, je vous dis où en est le piégeage, puis je retire tout le matériel." },
    ],
    after: (
      <>
        Les saisons et les habitudes des taupes sont détaillées sur la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Du bourg à la lisière de la forêt, voici où je piège le plus.",
    items: [
      { icon: Church, title: "Le bourg, près de l'église Saint-Martin", text: "jardins de maisons anciennes." },
      { icon: Landmark, title: "Autour de la Maison Renaissance", text: "petits jardins et cours du centre." },
      { icon: Castle, title: "Le château et son parc", text: "grandes pelouses et allées." },
      { icon: Droplets, title: "Les bords de l'Aujon", text: "jardins humides et prés en bord de rivière." },
      { icon: Trees, title: "La lisière de la forêt domaniale", text: "maisons isolées et terrains en bordure de bois." },
      { icon: Home, title: "Cour-l'Évêque, Giey, Aubepierre", text: "jardins de village et vergers." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du nombre de galeries actives et des contrôles prévus.",
      "Je vous envoie le devis après la visite, même à distance, avec le prix exact et le nombre de passages.",
    ],
    aside: { icon: FileText, title: "Vous n'êtes pas sur place ?", text: "Le devis et le suivi se font par téléphone ou par message." },
  },
  local: [
    {
      kind: "list",
      target: true,
      title: "Résidence secondaire : retrouver un jardin net",
      intro: "Vous arrivez pour la saison et le jardin est retourné ? Voici comment je m'organise à distance.",
      items: [
        { title: "Prévenez-moi avant", text: "quelques semaines avant votre arrivée, c'est l'idéal." },
        { title: "Laissez un accès", text: "portail ouvert ou clé chez un voisin." },
        { title: "Je pose et je contrôle", text: "sans vous attendre, en suivant le calendrier prévu." },
        { title: "Je vous fais un point", text: "après chaque passage, et je retire tout à la fin." },
      ],
      aside: { icon: CalendarDays, title: "Dites-moi vos dates", text: "Je cale le piégeage pour que tout soit retiré à votre arrivée." },
    },
    {
      kind: "text",
      title: "En bordure de forêt : piéger chez vous, surveiller la lisière",
      paragraphs: [
        "Avec la forêt domaniale tout autour, de nouvelles taupes peuvent toujours arriver. Le but est d'attraper vite celles qui s'installent dans votre jardin.",
        "Je ne pose qu'à l'intérieur de votre terrain. Après le piégeage, surveillez surtout le côté du bois : c'est par là que reviennent les taupes.",
      ],
      aside: { icon: Trees, title: "Un grand terrain boisé ?", text: "On définit ensemble la zone à protéger : pelouse, potager, abords de la maison." },
    },
    {
      kind: "levels",
      title: "À quel moment intervenir à Arc-en-Barrois ?",
      intro: "Selon vos séjours, certaines périodes sont plus efficaces.",
      items: [
        { title: "Fin d'hiver", text: "les monticules de l'hiver montrent bien les galeries : bon moment pour piéger." },
        { title: "Printemps", text: "avant votre arrivée, pour un jardin net à l'ouverture." },
        { title: "Été", text: "les taupes descendent quand il fait sec : on traite ce qui remonte." },
        { title: "Automne", text: "avant de fermer la maison, pour ne pas retrouver un réseau au printemps." },
      ],
    },
  ],
  call: {
    title: "Des taupes à Arc-en-Barrois ?",
    text: "Dites-moi quand le jardin est libre et comment y accéder : je m'occupe du reste.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Combien coûte un taupier à Arc-en-Barrois ?", answer: "C'est sur devis gratuit, selon la surface, les galeries et le nombre de contrôles. Je peux vous l'envoyer à distance." },
    { question: "Pouvez-vous intervenir sans que je sois là ?", answer: "Oui, avec un accès au jardin. Je vous fais un point après chaque contrôle." },
    { question: "La forêt va-t-elle ramener des taupes ?", answer: "C'est possible. En surveillant la lisière et en appelant dès les premiers monticules, ça reste un petit problème." },
    { question: "Quand piéger dans une résidence secondaire ?", answer: "Idéalement à la fin de l'hiver ou au début du printemps, pour que tout soit retiré à votre arrivée." },
    { question: "Intervenez-vous autour d'Arc-en-Barrois ?", answer: "Oui : Cour-l'Évêque, Coupray, Aubepierre-sur-Aube, Dancevoir, Giey-sur-Aujon, Saint-Loup-sur-Aujon, Bugnières, Richebourg, Leffonds et Ternat. Composez le 07 65 25 67 92." },
  ],
  nearby: {
    intro: "De la forêt d'Arc à Chaumont, je piège dans tout le secteur.",
    links: [
      { label: "Taupier Châteauvillain", to: "/taupes-chateauvillain" },
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
      { label: "Taupier Langres", to: "/taupes-langres" },
      { label: "Taupier Semoutiers-Montsaon", to: "/taupes-semoutiers-montsaon" },
    ],
    also: "Aussi à Arc-en-Barrois :",
    note: (
      <>
        Des souris dans la maison fermée ? Voyez la{" "}<Link to="/deratisation-arc-en-barrois" className={textLink}>dératisation à Arc-en-Barrois</Link>.
      </>
    ),
  },
};

const TaupesArcEnBarrois = () => <RodentTownPage town={town} />;

export default TaupesArcEnBarrois;
