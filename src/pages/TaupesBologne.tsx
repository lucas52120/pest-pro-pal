import { Link } from "react-router-dom";
import { Church, Droplets, Factory, Fence, FileText, Home, Mountain, Route, Shovel, Sprout, Waves } from "lucide-react";
import heroImage from "@/assets/taupe-sortie.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Bologne",
  postalCode: "52310",
  region: "Haute-Marne",
  slug: "/taupes-bologne",
  title: "Taupier à Bologne (52) : piégeage de taupes | Devis gratuit",
  description:
    "Des taupinières partout dans votre jardin à Bologne ? On pose les bons pièges au bon endroit, sans produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Bourg, vallée de la Marne et canal",
    text: "Votre jardin ressemble à un champ de taupinières ? Je lis le terrain, je pose les pièges au bon endroit, et je ne verse rien dans le sol.",
    highlight: "Pièges mécaniques, posés et relevés par moi",
    signsLabel: "Grands jardins de village : où commencer ?",
    image: heroImage,
    imageAlt: "Taupe sortant de terre, ses grandes pattes avant bien visibles",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["soucelier", "yerli", "bromann"],
  why: {
    title: "Pourquoi autant de taupes autour de Bologne ?",
    intro: "Entre la Marne, le canal et le Rognon, Bologne est bâtie sur des terres de vallée. Les grands jardins du bourg et des villages font le reste.",
    items: [
      { icon: Waves, title: "Une boucle de la Marne", text: "des terres alluviales profondes, faciles à creuser." },
      { icon: Droplets, title: "Le canal", text: "des berges et un chemin de halage enherbés où les galeries courent." },
      { icon: Home, title: "De grands jardins", text: "pelouses, vergers et potagers de village, souvent sans clôture." },
      { icon: Sprout, title: "Des prés tout autour", text: "vers Marault et Roôcourt-la-Côte, les taupes arrivent des champs." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Bologne ?",
    intro: "Quand il y a des taupinières partout, la tentation est de tout aplatir. Mauvaise idée : ce sont elles qui montrent où poser les pièges.",
    steps: [
      { title: "Je cherche les axes", text: "Les monticules alignés trahissent les galeries de passage, souvent vers une haie, un mur ou le canal." },
      { title: "Je piège les passages", text: "Des pièges mécaniques posés dans ces axes, là où la taupe passe chaque jour." },
      { title: "Je contrôle et j'ajuste", text: "Je relève, je déplace les pièges qui ne donnent rien, puis je retire tout." },
    ],
    after: (
      <>
        Le calendrier des taupes et les erreurs à éviter sont sur la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Du bourg aux villages voisins, voici où je piège le plus.",
    items: [
      { icon: Church, title: "Le bourg, près de l'église", text: "jardins de maisons anciennes, souvent en longueur." },
      { icon: Waves, title: "La boucle de la Marne", text: "jardins et prés en fond de vallée." },
      { icon: Route, title: "Le canal et le chemin de halage", text: "berges enherbées, terrains en bord d'eau." },
      { icon: Factory, title: "Le secteur industriel", text: "pelouses et talus autour des bâtiments." },
      { icon: Home, title: "Marault", text: "maisons de village, vergers et grands terrains." },
      { icon: Mountain, title: "Roôcourt-la-Côte", text: "jardins en pente et prés sur le coteau." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend surtout de la surface et de l'étendue des galeries. Un grand jardin de village couvert de monticules demande plus de pièges et de contrôles.",
      "Je regarde le terrain, puis vous avez le prix et le nombre de passages par écrit, avant de vous engager.",
    ],
    aside: { icon: FileText, title: "Commencer par l'essentiel", text: "On peut traiter d'abord la pelouse et le potager, puis le verger. C'est vous qui choisissez." },
  },
  local: [
    {
      kind: "cards",
      target: true,
      title: "Grands jardins de village : où commencer ?",
      intro: "Quand le terrain est grand, je ne pique pas au hasard. Voici mes priorités.",
      items: [
        { icon: Shovel, title: "Les monticules du matin", text: "la terre fraîche montre les galeries utilisées la nuit." },
        { icon: Route, title: "Les alignements", text: "une rangée de taupinières, c'est une galerie de passage." },
        { icon: Fence, title: "Les bordures", text: "haies, murs et allées : la taupe les longe souvent." },
        { icon: Sprout, title: "Le potager", text: "les dégâts y sont les plus visibles : je le protège en premier." },
      ],
    },
    {
      kind: "text",
      title: "Au bord du canal : des berges qui ramènent les taupes",
      paragraphs: [
        "Le long du canal et de la Marne, les berges enherbées forment de longs couloirs. Les taupes y circulent et entrent dans les jardins qui les bordent.",
        "Si votre terrain touche l'eau, surveillez surtout ce côté-là après le piégeage : c'est par là que reviendrait une nouvelle taupe.",
      ],
      aside: { icon: Droplets, title: "Un terrain inondable ?", text: "Après une crue, les taupes remontent vers les jardins. Appelez dès les premiers monticules." },
    },
    {
      kind: "dos",
      title: "Avant ma visite à Bologne",
      intro: "Trois minutes de préparation me font gagner une heure sur place.",
      yes: [
        { text: "Laissez les taupinières de la nuit telles quelles." },
        { text: "Montrez-moi d'où semblent venir les monticules : haie, pré, berge." },
        { text: "Signalez les tuyaux, câbles et regards enterrés." },
        { text: "Gardez les animaux à l'écart le jour de la pose." },
      ],
      no: [
        { text: "Passer le rouleau sur toute la pelouse." },
        { text: "Inonder les galeries au tuyau d'arrosage." },
        { text: "Poser des pièges vous-même au même moment." },
        { text: "Verser des produits dans les trous." },
      ],
    },
  ],
  call: {
    title: "Des taupes à Bologne ?",
    text: "Dites-moi la taille du terrain et ce qui est le plus touché : je vous propose une date.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Combien coûte un taupier à Bologne ?", answer: "Le devis est gratuit. Le prix dépend de la surface, du nombre de galeries actives et des contrôles prévus." },
    { question: "Mon jardin est couvert de taupinières : y a-t-il plusieurs taupes ?", answer: "Pas forcément : une seule taupe peut faire des dizaines de monticules. C'est la disposition des galeries qui le dit, pas leur nombre." },
    { question: "Faut-il inonder les galeries ?", answer: "Non : la taupe s'en va un temps, puis revient, et vous abîmez votre terrain. Le piégeage règle vraiment le problème." },
    { question: "Piégez-vous les terrains au bord du canal ?", answer: "Oui, en tenant compte des berges et des accès. Je signale les zones piégées pour les promeneurs si le terrain est ouvert." },
    { question: "Intervenez-vous autour de Bologne ?", answer: "Oui : Marault, Roôcourt-la-Côte, Vignory, Viéville, Froncles, Riaucourt, Jonchery et les villages de la vallée. Appelez le 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Entre Chaumont et Joinville, je piège dans toute la vallée.",
    links: [
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
      { label: "Taupier Froncles", to: "/taupes-froncles" },
      { label: "Taupier Joinville", to: "/taupes-joinville" },
      { label: "Taupier Semoutiers-Montsaon", to: "/taupes-semoutiers-montsaon" },
    ],
    also: "Aussi à Bologne :",
    note: (
      <>
        Des légumes rongés dans le potager ? C'est un campagnol : voyez la{" "}<Link to="/deratisation-bologne" className={textLink}>dératisation à Bologne</Link>.
      </>
    ),
  },
};

const TaupesBologne = () => <RodentTownPage town={town} />;

export default TaupesBologne;
