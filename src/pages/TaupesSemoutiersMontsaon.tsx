import { Link } from "react-router-dom";
import { Church, Fence, FileText, Home, Route, Sprout, Tractor, Trees, Worm } from "lucide-react";
import heroImage from "@/assets/taupinieres-ligne.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Semoutiers-Montsaon",
  postalCode: "52000",
  region: "Haute-Marne",
  slug: "/taupes-semoutiers-montsaon",
  title: "Taupier à Semoutiers-Montsaon (52) : piégeage de taupes",
  description:
    "Des taupes à Semoutiers-Montsaon ? Votre taupier est sur place : piégeur agréé, sans produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Votre taupier du village",
    text: "Je suis installé à Montsaon : vos taupinières, je les connais. Je piège la taupe dans sa galerie, sans produit, et je repasse facilement contrôler.",
    highlight: "Installé au village, contrôles faciles",
    signsLabel: "Votre voisin taupier : ce que ça change",
    image: heroImage,
    imageAlt: "Une rangée de taupinières de terre fraîche sur une pelouse",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["soucelier", "coustillet", "bromann"],
  why: {
    title: "Pourquoi les taupes aiment Semoutiers-Montsaon ?",
    intro: "Entre les deux villages, les jardins touchent des prés, des vergers et des champs. Les taupes y vivent à l'aise.",
    items: [
      { icon: Sprout, title: "Des prés partout", text: "les champs et pâtures entourent les deux villages." },
      { icon: Trees, title: "Des vergers", text: "de grands terrains plantés où les galeries s'étendent." },
      { icon: Home, title: "Des jardins de village", text: "grands, peu clôturés, ouverts sur la campagne." },
      { icon: Worm, title: "Une terre vivante", text: "un sol riche en vers, garde-manger idéal." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Semoutiers-Montsaon ?",
    intro: "Être sur place change une chose : je peux contrôler souvent, sans long déplacement. Les pièges restent moins longtemps dans votre jardin.",
    steps: [
      { title: "Je viens voir rapidement", text: "Le diagnostic se cale facilement : je suis à quelques minutes." },
      { title: "Je pose dans les galeries actives", text: "Des pièges mécaniques, sans produit, signalés pour la famille." },
      { title: "Je contrôle souvent", text: "Des passages rapprochés, puis je retire tout dès que la terre ne bouge plus." },
    ],
    after: (
      <>
        Les signes à repérer et les erreurs à éviter sont sur la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Montsaon, Semoutiers et leurs abords : voici où je piège le plus.",
    items: [
      { icon: Home, title: "Montsaon", text: "maisons de pierre, granges et jardins le long de la rue Principale." },
      { icon: Church, title: "Semoutiers", text: "jardins de village et vergers autour du bourg." },
      { icon: Tractor, title: "Les exploitations", text: "prés, abords de bâtiments et chemins." },
      { icon: Route, title: "Vers Chaumont et Châteauvillain", text: "maisons isolées et terrains en bord de route." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du nombre de galeries actives et des contrôles prévus.",
      "Je viens voir, puis vous avez le prix exact par écrit avant le premier piège.",
    ],
    aside: { icon: FileText, title: "Sur place", text: "Pas de long trajet à vous facturer : vous le voyez sur le devis." },
  },
  local: [
    {
      kind: "list",
      target: true,
      title: "Votre voisin taupier : ce que ça change",
      intro: "Je ne vous promets pas l'impossible, mais être installé ici a de vrais avantages.",
      items: [
        { title: "Un diagnostic facile à caler", text: "je peux passer voir le terrain sans organiser une grande tournée." },
        { title: "Des contrôles rapprochés", text: "les pièges ne restent pas plus longtemps que nécessaire." },
        { title: "Je connais le terrain", text: "les prés et les haies d'où arrivent les taupes du village." },
        { title: "Un suivi simple", text: "une nouvelle taupinière ? Je repasse vérifier." },
      ],
    },
    {
      kind: "cards",
      title: "Grands terrains et vergers du village",
      intro: "Dans un grand jardin, je commence par ce qui compte le plus pour vous.",
      items: [
        { icon: Home, title: "Les abords de la maison", text: "pelouse et terrasse, là où les taupinières gênent le plus." },
        { icon: Sprout, title: "Le potager", text: "pour protéger les semis et les jeunes plants." },
        { icon: Trees, title: "Le verger", text: "pour que l'herbe reste fauchable sans terre ni cailloux." },
        { icon: Fence, title: "La limite avec le pré", text: "pour surveiller l'arrivée de nouvelles taupes." },
      ],
    },
    {
      kind: "dos",
      title: "Avant ma visite",
      intro: "Comme je suis à côté, je peux passer vite. Voici comment m'aider.",
      yes: [
        { text: "Laissez les monticules de la nuit." },
        { text: "Montrez-moi d'où ils semblent venir." },
        { text: "Signalez les tuyaux et câbles enterrés." },
        { text: "Tenez les animaux à l'écart le jour de la pose." },
      ],
      no: [
        { text: "Aplatir toute la pelouse avant mon passage." },
        { text: "Verser des produits dans les trous." },
        { text: "Poser vos propres pièges en même temps." },
        { text: "Déplacer les repères des pièges." },
      ],
    },
  ],
  call: {
    title: "Des taupes au village ?",
    text: "Appelez-moi : je suis à quelques minutes, on fixe le passage ensemble.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Combien coûte un taupier à Semoutiers-Montsaon ?", answer: "C'est sur devis gratuit. Le prix dépend de la surface, des galeries et des contrôles, et vous le connaissez avant de commencer." },
    { question: "Pouvez-vous venir vite ?", answer: "Je suis installé à Montsaon : le diagnostic se cale facilement. Appelez-moi, je vous dis tout de suite quand je peux passer." },
    { question: "Combien de temps restent les pièges ?", answer: "Le temps qu'il faut pour attraper la taupe, avec des contrôles rapprochés. Je les retire dès que la terre ne bouge plus." },
    { question: "Piégez-vous aussi dans les prés ?", answer: "Oui, pour les exploitations et les grands terrains. On commence par les zones les plus touchées." },
    { question: "Intervenez-vous dans les villages voisins ?", answer: "Oui : Chaumont, Villiers-le-Sec, Richebourg, Châteauvillain, Marmesse et tous les alentours. Appelez le 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Depuis Montsaon, je piège dans toute la Haute-Marne.",
    links: [
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
      { label: "Taupier Châteauvillain", to: "/taupes-chateauvillain" },
      { label: "Taupier Bologne", to: "/taupes-bologne" },
      { label: "Taupier Arc-en-Barrois", to: "/taupes-arc-en-barrois" },
    ],
    also: "Aussi à Semoutiers-Montsaon :",
    note: (
      <>
        Des rongeurs dans la grange ? Voyez la{" "}<Link to="/deratisation-semoutiers-montsaon" className={textLink}>dératisation à Semoutiers-Montsaon</Link>.
      </>
    ),
  },
};

const TaupesSemoutiersMontsaon = () => <RodentTownPage town={town} />;

export default TaupesSemoutiersMontsaon;
