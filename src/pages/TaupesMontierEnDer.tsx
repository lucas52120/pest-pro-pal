import { Link } from "react-router-dom";
import { Church, Droplets, Fence, FileText, Home, Landmark, Trees, Waves, Wrench } from "lucide-react";
import heroImage from "@/assets/taupe-hero.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Montier-en-Der",
  postalCode: "52220",
  region: "Haute-Marne",
  slug: "/taupes-montier-en-der",
  title: "Taupier à Montier-en-Der (52) : piégeage de taupes",
  description:
    "Taupes à Montier-en-Der ? Vos pièges ne donnent rien ? Appelez un piégeur agréé, sans produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Prés, haras et jardins du Der",
    text: "Vous avez déjà posé des pièges, sans résultat ? Le placement fait tout. Je trouve la bonne galerie et je piège, sans produit chimique.",
    highlight: "Le bon piège, au bon endroit",
    signsLabel: "Vos pièges ne prennent rien ? Les erreurs courantes",
    image: heroImage,
    imageAlt: "Taupe en gros plan, pelage noir et grandes pattes roses",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["mathieu", "fontanive", "coustillet"],
  why: {
    title: "Pourquoi le Der attire-t-il autant les taupes ?",
    intro: "Terres humides, prés, étangs et grands terrains : le pays du Der est un paradis pour les taupes, des jardins du bourg jusqu'au lac.",
    items: [
      { icon: Droplets, title: "Des sols humides", text: "argileux et frais, autour de la Voire et des étangs." },
      { icon: Fence, title: "Des prés partout", text: "prairies, pâtures et prés à chevaux sans fin." },
      { icon: Trees, title: "Des haies et des bois", text: "qui relient les terrains et servent de refuges." },
      { icon: Home, title: "Des maisons secondaires", text: "vers le lac, des jardins où personne ne voit la taupe s'installer." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Montier-en-Der ?",
    intro: "Un piège posé au hasard ne prend rien, même bien réglé. Ce qui compte, c'est la galerie choisie et la façon de le poser.",
    steps: [
      { title: "Je choisis la bonne galerie", text: "Celle qui est active et que la taupe emprunte tous les jours, pas une galerie de chasse abandonnée." },
      { title: "Je pose sans laisser de trace", text: "Le piège est mis en place proprement, sans odeur, et la lumière ne passe pas dans la galerie." },
      { title: "Je contrôle et je déplace", text: "Si un piège ne prend rien, je comprends pourquoi et je le change de place." },
    ],
    after: (
      <>
        Plus d'informations sur le comportement des taupes sur la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "De l'abbatiale au lac du Der, voici où je piège le plus.",
    items: [
      { icon: Church, title: "Autour de l'abbatiale", text: "jardins de bourg, pelouses et cours." },
      { icon: Landmark, title: "La halle au blé et le centre", text: "jardins clos derrière les maisons." },
      { icon: Fence, title: "Le secteur du haras", text: "prés et paddocks, où les taupinières gênent les chevaux." },
      { icon: Droplets, title: "Les abords de la Voire", text: "jardins humides et prés en bord de rivière." },
      { icon: Home, title: "Robert-Magny", text: "maisons de village et grands terrains." },
      { icon: Waves, title: "Vers le lac du Der", text: "chalets, gîtes et résidences de week-end." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, de l'étendue des galeries et du nombre de contrôles. Un jardin de bourg et un paddock ne demandent pas le même travail.",
      "Le déplacement dans le Der est annoncé dès votre appel. Après la visite, vous avez le prix exact par écrit.",
    ],
    aside: { icon: FileText, title: "Le Der, c'est loin ?", text: "Un peu : c'est pour ça que je regroupe les passages et que tout est annoncé avant." },
  },
  local: [
    {
      kind: "list",
      target: true,
      title: "Vos pièges ne prennent rien ? Les erreurs courantes",
      intro: "Beaucoup m'appellent après avoir essayé eux-mêmes. Voici ce qui coince le plus souvent.",
      items: [
        { title: "Une galerie morte", text: "le piège est dans une galerie que la taupe n'utilise plus." },
        { title: "Une odeur", text: "des mains, de l'huile ou d'un piège neuf : la taupe contourne." },
        { title: "De la lumière", text: "une galerie mal refermée : la taupe rebouche et évite le passage." },
        { title: "Un mauvais réglage", text: "le piège se déclenche trop tard ou se bloque dans la terre." },
      ],
      aside: { icon: Wrench, title: "Vous avez vos propres pièges ?", text: "Retirez-les avant mon passage : deux personnes qui piègent en même temps se gênent." },
    },
    {
      kind: "text",
      title: "Haras et prés à chevaux : attention aux galeries",
      paragraphs: [
        "Dans un paddock, une galerie qui s'effondre sous le sabot peut faire trébucher un cheval. Les taupinières abîment aussi l'herbe et salissent le foin à la fauche.",
        "Je pose les pièges quand les chevaux sont dans un autre pré, et je vous indique combien de temps garder la zone libre. Les pièges sont dans la galerie, signalés, sans aucun produit.",
      ],
      aside: { icon: Fence, title: "Plusieurs paddocks ?", text: "On les traite les uns après les autres, en faisant tourner les chevaux." },
    },
    {
      kind: "list",
      title: "Résidences secondaires près du lac : à faire avant de revenir",
      intro: "Vous arrivez au printemps et le jardin est retourné ? Voici comment s'organiser à distance.",
      items: [
        { title: "Prévenez-moi tôt", text: "un passage avant votre arrivée, c'est un jardin propre à l'ouverture." },
        { title: "Laissez un accès", text: "un portail ouvert ou une clé chez un voisin suffit." },
        { title: "Je vous tiens au courant", text: "après chaque contrôle, je vous dis où en est le piégeage." },
      ],
    },
  ],
  call: {
    title: "Des taupes dans le Der ?",
    text: "Dites-moi si c'est un jardin, un pré ou un paddock : je vous propose une date.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Combien coûte un taupier à Montier-en-Der ?", answer: "Sur devis gratuit. Le prix dépend de la surface, des galeries et des contrôles, et le déplacement est annoncé au téléphone." },
    { question: "Pourquoi mes pièges ne prennent-ils rien ?", answer: "Le plus souvent, la galerie n'est plus utilisée, ou le piège a gardé une odeur. Le choix du passage compte plus que le modèle de piège." },
    { question: "Les pièges sont-ils dangereux pour les chevaux ?", answer: "Ils sont dans la galerie, sous terre, et signalés. Je vous dis combien de temps garder le pré libre." },
    { question: "Pouvez-vous intervenir sans que je sois là ?", answer: "Oui, si j'ai accès au jardin. Je vous préviens après chaque contrôle." },
    { question: "Intervenez-vous autour de Montier-en-Der ?", answer: "Oui : Planrupt, Frampas, Ceffonds, Thilleux, Sommevoire, Rives Dervoises, Voillecomte, Éclaron-Braucourt-Sainte-Livière et les villages autour. Appelez le 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je viens depuis Chaumont dans tout le nord-ouest du département.",
    links: [
      { label: "Taupier Wassy", to: "/taupes-wassy" },
      { label: "Taupier Saint-Dizier", to: "/taupes-saint-dizier" },
      { label: "Taupier Joinville", to: "/taupes-joinville" },
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
    ],
    also: "Aussi à Montier-en-Der :",
    note: (
      <>
        Des rongeurs dans la grange plutôt que des taupes au pré ? Voyez la{" "}<Link to="/deratisation-montier-en-der" className={textLink}>dératisation à Montier-en-Der</Link>.
      </>
    ),
  },
};

const TaupesMontierEnDer = () => <RodentTownPage town={town} />;

export default TaupesMontierEnDer;
