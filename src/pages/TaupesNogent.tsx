import { Link } from "react-router-dom";
import { Building2, Droplets, Factory, FileText, FlaskConical, Flower2, Footprints, Home, Landmark, Radio, Route, Sprout, Trees, Wine } from "lucide-react";
import heroImage from "@/assets/taupinieres.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Nogent",
  postalCode: "52800",
  region: "Haute-Marne",
  slug: "/taupes-nogent",
  title: "Taupier à Nogent (52) : piégeage de taupes | Devis gratuit",
  description:
    "Chaque matin, de nouvelles taupinières à Nogent ? Un taupier s'en occupe, sans produit chimique, 7j/7. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Potagers, pelouses et prés",
    text: "Chaque matin, de nouveaux monticules dans le potager ou la pelouse ? Je piège la taupe dans sa galerie, sans aucun produit.",
    highlight: "Aucun produit chimique près de vos légumes",
    signsLabel: "Le test du talon : savoir si une galerie sert encore",
    image: heroImage,
    imageAlt: "Taupinière de terre noire au milieu d'une pelouse couverte de feuilles",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["jc", "rigny", "soucelier"],
  why: {
    title: "Pourquoi les taupes s'installent-elles dans les jardins de Nogent ?",
    intro: "Entre le haut et le bas de Nogent, beaucoup de maisons ont un grand potager. Une terre travaillée et amendée attire les vers, et donc les taupes.",
    items: [
      { icon: Sprout, title: "Des potagers bien soignés", text: "une terre riche en compost, pleine de vers de terre." },
      { icon: Droplets, title: "Des arrosages réguliers", text: "un sol souple tout l'été, facile à creuser." },
      { icon: Trees, title: "Les prés autour", text: "vers Odival, Donnemarie ou Essey-les-Eaux, les taupes arrivent des champs." },
      { icon: Home, title: "Les lotissements récents", text: "des pelouses neuves sur une terre encore légère." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes dans un potager ?",
    intro: "Dans un potager, pas question de verser n'importe quoi dans le sol. Le piégeage mécanique ne laisse aucun produit près de vos légumes.",
    steps: [
      { title: "Je trouve la bonne galerie", text: "Je cherche les passages qui longent les bordures et les allées, là où la taupe circule tous les jours." },
      { title: "Je piège entre les rangs", text: "Sans abîmer vos plantations : le piège va dans la galerie, la terre est remise en place." },
      { title: "Je contrôle et je range", text: "Je relève les pièges à chaque passage et je reprends tout quand la terre ne bouge plus." },
    ],
    after: (
      <>
        Tous les conseils pour un jardin sans taupinières sont sur la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Du haut au bas de Nogent et dans les villages autour, voici où je piège le plus.",
    items: [
      { icon: Home, title: "Nogent-le-Haut", text: "maisons avec grands jardins et potagers." },
      { icon: Landmark, title: "Nogent-le-Bas", text: "jardins plus petits, souvent clos de murs." },
      { icon: Building2, title: "Les lotissements", text: "pelouses récentes et haies encore jeunes." },
      { icon: Factory, title: "La zone industrielle", text: "pelouses et talus autour des bâtiments." },
      { icon: Trees, title: "Odival, Donnemarie, Essey-les-Eaux", text: "vergers, prés et terrains en bord de village." },
      { icon: Route, title: "Les bords de route", text: "talus enherbés qui servent de couloirs aux taupes." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface du jardin, de l'étendue des galeries et du nombre de contrôles. Un potager de quelques mètres carrés demande moins de travail qu'un grand terrain.",
      "Je viens voir, puis vous avez un devis gratuit avec le prix exact et les passages prévus.",
    ],
    aside: { icon: FileText, title: "Avant de semer ?", text: "Appelez quelques semaines avant les semis : un potager traité tôt, ce sont des rangs qui restent droits." },
  },
  local: [
    {
      kind: "list",
      target: true,
      title: "Le test du talon : savoir si une galerie sert encore",
      intro: "Un geste simple pour savoir si la taupe est toujours là, avant de m'appeler.",
      items: [
        { title: "Repérez une galerie", text: "un petit bourrelet sous l'herbe, entre deux taupinières." },
        { title: "Écrasez-la du talon", text: "sur une longueur de pied, sans creuser." },
        { title: "Revenez le lendemain", text: "si le bourrelet est soulevé de nouveau, la galerie est active." },
        { title: "Notez l'endroit", text: "c'est exactement là que je poserai un piège." },
      ],
      aside: { icon: Footprints, title: "Pas de changement ?", text: "La galerie est sans doute abandonnée. Faites le test ailleurs, près des monticules les plus frais." },
    },
    {
      kind: "text",
      title: "Potagers et jardins familiaux : protéger les semis",
      paragraphs: [
        "La taupe ne mange pas vos légumes, mais ses galeries soulèvent les semis et dessèchent les racines. Dans un potager, quelques jours suffisent pour perdre un rang de carottes ou de salades.",
        "Le plus efficace est d'intervenir avant les semis de printemps. Les pièges sont posés dans les allées et les bordures, sans retourner vos planches de culture.",
      ],
    },
    {
      kind: "cards",
      title: "Ce qui n'éloigne pas vraiment les taupes",
      intro: "Beaucoup de remèdes circulent. Voici ceux qu'on me décrit le plus souvent, et pourquoi ils déçoivent.",
      items: [
        { icon: Radio, title: "Les appareils à ultrasons", text: "la taupe s'y habitue vite ou creuse un peu plus loin." },
        { icon: Wine, title: "Les bouteilles plantées", text: "le bruit du vent ne la dérange pas sous terre." },
        { icon: Flower2, title: "Les plantes répulsives", text: "au mieux, elles déplacent la taupe de quelques mètres." },
        { icon: FlaskConical, title: "Les produits versés", text: "essence, javel ou naphtaline polluent votre terre sans régler le problème." },
      ],
    },
  ],
  call: {
    title: "Des taupes à Nogent ?",
    text: "Dites-moi si c'est le potager, la pelouse ou un pré : je vous propose une date.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Combien coûte un taupier à Nogent ?", answer: "Le devis est gratuit. Le prix dépend de la surface, des galeries et du nombre de contrôles, et vous le connaissez avant que je commence." },
    { question: "Le piégeage est-il sans risque pour mon potager ?", answer: "Oui : aucun produit n'est utilisé. Les pièges vont dans les galeries, et la terre est remise en place autour." },
    { question: "Les taupes mangent-elles les légumes ?", answer: "Non, elles mangent des vers et des larves. Mais leurs galeries soulèvent les semis et dessèchent les racines." },
    { question: "Quand faut-il traiter un potager ?", answer: "Idéalement avant les semis de printemps. Plus tôt la taupe est attrapée, moins il y a de dégâts." },
    { question: "Intervenez-vous autour de Nogent ?", answer: "Oui : Odival, Donnemarie, Essey-les-Eaux, Is-en-Bassigny, Biesles, Mandres-la-Côte et les autres villages du secteur. Mon numéro : 07 65 25 67 92." },
  ],
  nearby: {
    intro: "De Nogent au Bassigny, je piège dans tout le secteur.",
    links: [
      { label: "Taupier Langres", to: "/taupes-langres" },
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
      { label: "Taupier Bourbonne-les-Bains", to: "/taupes-bourbonne-les-bains" },
      { label: "Taupier Chalindrey", to: "/taupes-chalindrey" },
    ],
    also: "Aussi à Nogent :",
    note: (
      <>
        Des légumes rongés par en dessous ? C'est un campagnol, pas une taupe : voyez la{" "}<Link to="/deratisation-nogent" className={textLink}>dératisation à Nogent</Link>.
      </>
    ),
  },
};

const TaupesNogent = () => <RodentTownPage town={town} />;

export default TaupesNogent;
