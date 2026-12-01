import { Link } from "react-router-dom";
import { Bird, Church, FileText, Home, Landmark, MapPin, SprayCan, Store, Sun, Warehouse, Waves, Wheat } from "lucide-react";
import heroImage from "@/assets/pigeons-toit.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Montier-en-Der",
  postalCode: "52220",
  region: "Haute-Marne",
  slug: "/depigeonnisation-montier-en-der",
  title: "Entreprise de dépigeonnage à Montier-en-Der (52)",
  description:
    "Balcon ou toiture envahis par les pigeons à Montier-en-Der ? On les tient à distance, sans les tuer. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Maisons, granges et bâtiments",
    text: "Des pigeons dans la grange ou sur le toit de la maison ? À Montier-en-Der, je ferme leurs accès et je protège les rebords, sans tuer les oiseaux.",
    highlight: "Fauconnier : je connais le comportement des oiseaux",
    signsLabel: "Grange, maison ou toit : ce que je pose",
    image: heroImage,
    imageAlt: "Pigeons posés sur une lucarne et le bord d'un toit",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["bromann", "rigny", "yerli"],
  why: {
    title: "Pourquoi les pigeons s'installent-ils à Montier-en-Der ?",
    intro: "Des champs de céréales, des granges, un grand lac tout proche : les pigeons ne manquent de rien.",
    items: [
      { icon: Wheat, title: "Les champs de céréales", text: "du grain à volonté autour du bourg." },
      { icon: Warehouse, title: "Les granges et hangars", text: "de grands volumes abrités, souvent ouverts." },
      { icon: Church, title: "L'abbatiale", text: "un clocher et des corniches très hauts." },
      { icon: Waves, title: "Le lac du Der et la Voire", text: "de l'eau à proximité." },
    ],
  },
  how: {
    title: "Comment protéger une grange contre les pigeons ?",
    intro: "Dans un bâtiment agricole, les pigeons salissent le grain, le foin et le matériel. Il faut les empêcher d'atteindre les poutres.",
    steps: [
      { title: "Je regarde le bâtiment", text: "Ouvertures, hauteur, poutres, nids : je note tout avant de chiffrer." },
      { title: "Je pose un filet sous la charpente", text: "Il empêche les pigeons de se poser, sans gêner le passage des engins en dessous." },
      { title: "Je protège les rebords extérieurs", text: "Pics ou fils sur les appuis et le faîtage où ils se posent." },
    ],
    after: (
      <>
        Pour les rats et souris dans les bâtiments, voyez la page{" "}<Link to="/deratisation-agricole" className={textLink}>dératisation agricole</Link>. Toutes les méthodes anti-pigeons sont sur la page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage</Link>.
      </>
    ),
  },
  where: {
    intro: "Voici les endroits de Montier-en-Der et des environs où j'interviens le plus.",
    items: [
      { icon: Church, title: "Autour de l'abbatiale", text: "maisons du bourg, toits et corniches." },
      { icon: Landmark, title: "Le secteur du haras", text: "grands bâtiments, écuries et toitures." },
      { icon: Store, title: "La halle au blé", text: "façades, commerces et rebords." },
      { icon: Waves, title: "Les bords de la Voire", text: "maisons et dépendances." },
      { icon: MapPin, title: "Vers l'hippodrome de la Crouée", text: "bâtiments et hangars." },
      { icon: Warehouse, title: "Les fermes alentour", text: "granges, hangars et stockages." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du dispositif, de la hauteur et de l'accès. Une grande grange ne se chiffre pas comme une maison.",
      "Le devis est gratuit. Je vous dis aussi s'il vaut mieux protéger tout le bâtiment ou seulement une partie.",
    ],
    aside: { icon: Warehouse, title: "Bâtiment agricole", text: "La pose tient compte des machines et du stockage." },
  },
  local: [
    {
      kind: "cards",
      target: true,
      title: "Grange, maison ou toit : ce que je pose",
      intro: "Selon le bâtiment, la solution change. Aucune ne tue les oiseaux.",
      items: [
        { icon: Warehouse, title: "La grange ou le hangar", text: "un filet tendu sous la charpente." },
        { icon: Home, title: "La maison", text: "pics ou fils sur les rebords, grillage sur les entrées du grenier." },
        { icon: Sun, title: "Les panneaux solaires", text: "un grillage sur le pourtour, pour qu'ils ne nichent pas dessous." },
        { icon: Landmark, title: "Les grands toits", text: "selon la configuration, un système électrique ou une répulsion laser." },
      ],
    },
    {
      kind: "text",
      title: "Grain, foin et fientes : un vrai souci",
      paragraphs: [
        "Les pigeons mangent le grain stocké et laissent des fientes sur le foin, la paille et le matériel. Les fientes rendent aussi les sols et les échelles glissants.",
        "Plus ils sont nombreux, plus ils en attirent d'autres. Mieux vaut agir dès les premiers oiseaux.",
      ],
      aside: { icon: SprayCan, title: "Nettoyage", text: "Sur demande, j'enlève les fientes accumulées et je désinfecte." },
    },
    {
      kind: "list",
      title: "Pigeon ou autre oiseau ? Je vérifie",
      intro: "Près du lac du Der, on voit beaucoup d'oiseaux. Avant toute pose, je regarde de quelle espèce il s'agit.",
      items: [
        { title: "Le pigeon des villes", text: "le plus courant sur les bâtiments." },
        { title: "Le pigeon ramier", text: "plus gros, il vit surtout dans les arbres et les champs." },
        { title: "La tourterelle", text: "plus petite, elle niche aussi près des maisons." },
        { title: "L'hirondelle", text: "espèce protégée : on ne touche pas à ses nids." },
      ],
      aside: { icon: Bird, title: "Fauconnier", text: "Je reconnais les espèces et je sais ce qui est permis." },
    },
  ],
  call: {
    title: "Des pigeons à Montier-en-Der ?",
    text: "Maison, grange ou hangar : décrivez-moi le bâtiment, et je vous dis ce qui peut être posé.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Montier-en-Der ?", answer: "Il dépend de la surface, du dispositif, de la hauteur et de l'accès. Le devis est gratuit et vous le recevez avant la pose." },
    { question: "Pouvez-vous protéger un hangar agricole ?", answer: "Oui. Je pose le plus souvent un filet sous la charpente, adapté à la hauteur et aux engins." },
    { question: "Les pigeons ramiers posent-ils les mêmes problèmes ?", answer: "Ils restent surtout dans les champs et les arbres. Sur les bâtiments, c'est en général le pigeon des villes. Je vérifie sur place." },
    { question: "Peut-on enlever un nid d'hirondelle ?", answer: "Non, les hirondelles sont protégées. Je ne touche pas à leurs nids." },
    { question: "Le nettoyage est-il compris ?", answer: "Seulement s'il est prévu au devis." },
    { question: "Intervenez-vous autour de Montier-en-Der ?", answer: "Oui : Planrupt, Frampas, Ceffonds, Thilleux, Sommevoire, Rives Dervoises, Voillecomte, Éclaron-Braucourt-Sainte-Livière et les villages autour. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je me déplace à Montier-en-Der et dans tout le pays du Der.",
    links: [
      { label: "Dépigeonnage Wassy", to: "/depigeonnisation-wassy" },
      { label: "Dépigeonnage Saint-Dizier", to: "/depigeonnisation-saint-dizier" },
      { label: "Dépigeonnage Joinville", to: "/depigeonnisation-joinville" },
      { label: "Dépigeonnage Vitry-le-François", to: "/depigeonnisation-vitry-le-francois" },
    ],
    also: "Un autre nuisible à Montier-en-Der ?",
    note: (
      <>
        Des taupes dans le jardin ? Voyez la page{" "}<Link to="/taupes-montier-en-der" className={textLink}>taupier à Montier-en-Der</Link>.
      </>
    ),
  },
};

const DepigeonnisationMontierEnDer = () => <RodentTownPage town={town} />;

export default DepigeonnisationMontierEnDer;
