import { Link } from "react-router-dom";
import { CalendarDays, Castle, Droplets, FileText, Home, Hotel, Sprout, Trees, Waves } from "lucide-react";
import heroImage from "@/assets/taupinieres.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Bourbonne-les-Bains",
  postalCode: "52400",
  region: "Haute-Marne",
  slug: "/taupes-bourbonne-les-bains",
  title: "Taupier à Bourbonne-les-Bains (52) : piégeage de taupes",
  description:
    "Les taupes ont pris votre jardin à Bourbonne-les-Bains ? Un piégeur agréé s'en occupe, sans produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Maisons, meublés et hôtels",
    text: "Le jardin du meublé est plein de taupinières juste avant l'arrivée des curistes ? Je piège la taupe, discrètement et sans produit.",
    highlight: "Discret, organisé selon vos locations",
    signsLabel: "Meublés et hôtels : une pelouse nette pour vos curistes",
    image: heroImage,
    imageAlt: "Taupinière de terre noire au milieu d'une pelouse couverte de feuilles",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["coustillet", "jc", "muller"],
  why: {
    title: "Pourquoi des taupes dans les jardins de Bourbonne ?",
    intro: "Entre l'Apance, les prés du Bassigny et les jardins peu fréquentés hors saison, la taupe a la vie facile à Bourbonne.",
    items: [
      { icon: Droplets, title: "L'Apance et le ruisseau de Borne", text: "des terres humides où les vers abondent." },
      { icon: Home, title: "Des jardins vides l'hiver", text: "meublés et résidences secondaires : personne ne voit la taupe arriver." },
      { icon: Sprout, title: "Des pelouses entretenues", text: "un gazon arrosé pour accueillir les clients, c'est un garde-manger." },
      { icon: Trees, title: "Les prés autour", text: "vers Serqueux et les Coiffy, les taupes arrivent des champs." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Bourbonne-les-Bains ?",
    intro: "Pour un hébergement, il faut faire vite et sans gêner les clients. Le piégeage mécanique est discret : rien ne se voit, rien ne sent.",
    steps: [
      { title: "Je repère les galeries", text: "Quand le jardin est libre, je cherche les passages actifs et la terre fraîche." },
      { title: "Je pose les pièges discrètement", text: "Dans la galerie, signalés, à l'écart des terrasses et des allées des clients." },
      { title: "Je contrôle et je reprends tout", text: "Je relève les pièges, puis je retire le matériel avant les arrivées suivantes." },
    ],
    after: (
      <>
        Pour comprendre le rythme des taupes au fil des saisons, voyez la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Côté thermes ou côté campagne, voici où je piège le plus à Bourbonne.",
    items: [
      { icon: Waves, title: "Autour des Thermes", text: "jardins de meublés et de résidences." },
      { icon: Hotel, title: "Les rues des hôtels", text: "pelouses et parcs d'établissements." },
      { icon: Castle, title: "La Porte-Galon et le vieux centre", text: "jardins clos derrière les maisons anciennes." },
      { icon: Droplets, title: "L'Apance et le ruisseau de Borne", text: "jardins humides et prés en bord d'eau." },
      { icon: Home, title: "Villars-Saint-Marcellin et Genrupt", text: "maisons de village et grands jardins." },
      { icon: Trees, title: "Vers Serqueux et les Coiffy", text: "vergers, prés et pâtures." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du nombre de galeries actives et du nombre de contrôles. Un petit jardin de meublé se traite plus vite qu'un parc d'hôtel.",
      "Je viens voir quand c'est possible pour vous, puis vous recevez le prix exact et le calendrier des passages.",
    ],
    aside: { icon: FileText, title: "Plusieurs logements ?", text: "Dites-le-moi : on regroupe les visites pour limiter les déplacements." },
  },
  local: [
    {
      kind: "list",
      target: true,
      title: "Meublés et hôtels : une pelouse nette pour vos curistes",
      intro: "Vos clients voient le jardin avant la chambre. Voici comment j'organise le piégeage autour de vos réservations.",
      items: [
        { title: "Avant la saison", text: "un passage au printemps, avant les premières cures, évite les mauvaises surprises." },
        { title: "Entre deux locations", text: "je pose et je contrôle quand le logement est libre." },
        { title: "Pendant un séjour", text: "les pièges sont à l'écart des terrasses et des allées, et bien signalés." },
        { title: "En fin de piégeage", text: "tout le matériel est retiré, la terre est remise en place." },
      ],
      aside: { icon: CalendarDays, title: "Donnez-moi vos dates", text: "Je cale les passages sur votre calendrier de location." },
    },
    {
      kind: "text",
      title: "Jardins au bord de l'Apance : une terre que les taupes adorent",
      paragraphs: [
        "Près de l'eau, le sol reste souple et plein de vers même en été. Les taupes y restent actives plus longtemps qu'en haut de la ville.",
        "Dans ces jardins, mieux vaut agir dès les premiers monticules. Un réseau bien installé au bord de l'eau demande plus de pièges et plus de contrôles.",
      ],
    },
    {
      kind: "dos",
      title: "Avant mon passage : les bons gestes",
      intro: "Que vous soyez sur place ou non, voici ce qui m'aide.",
      yes: [
        { text: "Laissez les monticules frais : ils me guident vers les galeries actives." },
        { text: "Indiquez-moi les arrosages enterrés et les câbles d'éclairage du jardin." },
        { text: "Prévenez vos clients que des zones sont signalées." },
        { text: "Donnez-moi un accès au jardin si vous n'êtes pas là." },
      ],
      no: [
        { text: "Faire ratisser tout le jardin par l'entretien juste avant ma visite." },
        { text: "Verser de l'essence ou des produits dans les trous." },
        { text: "Laisser les clients déplacer les repères ou les pièges." },
        { text: "Attendre la fin de saison si les taupinières s'étendent." },
      ],
    },
  ],
  call: {
    title: "Des taupes à Bourbonne ?",
    text: "Dites-moi le logement concerné et quand le jardin est libre : on s'organise.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un taupier à Bourbonne-les-Bains ?", answer: "C'est sur devis gratuit, selon la surface, les galeries et le nombre de contrôles. Vous connaissez le prix avant le premier piège." },
    { question: "Peut-on piéger pendant qu'un curiste occupe le logement ?", answer: "Oui, si les zones piégées restent à l'écart des passages. Je les signale et je préviens le loueur." },
    { question: "Faut-il être présent pendant le piégeage ?", answer: "Non, si j'ai accès au jardin. Je vous dis après chaque contrôle où en est le piégeage." },
    { question: "Les taupes reviennent-elles chaque année ?", answer: "Elles peuvent revenir depuis les prés voisins. Un passage au printemps, avant la saison, limite les mauvaises surprises." },
    { question: "Intervenez-vous autour de Bourbonne-les-Bains ?", answer: "Oui : Serqueux, Coiffy-le-Haut, Coiffy-le-Bas, Montcharvot, Laneuvelle, Fresnes-sur-Apance, Damrémont, Melay, Voisey et les autres villages. Téléphone : 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je couvre Bourbonne et tout l'est de la Haute-Marne.",
    links: [
      { label: "Taupier Langres", to: "/taupes-langres" },
      { label: "Taupier Chalindrey", to: "/taupes-chalindrey" },
      { label: "Taupier Nogent", to: "/taupes-nogent" },
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
    ],
    also: "Aussi à Bourbonne-les-Bains :",
    note: (
      <>
        Des souris dans le meublé plutôt que des taupes au jardin ? Voyez la{" "}<Link to="/deratisation-bourbonne-les-bains" className={textLink}>dératisation à Bourbonne-les-Bains</Link>.
      </>
    ),
  },
};

const TaupesBourbonne = () => <RodentTownPage town={town} />;

export default TaupesBourbonne;
