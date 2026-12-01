import { Link } from "react-router-dom";
import { Church, Droplets, Factory, Fence, FileText, Footprints, Home, Sprout, Tractor, Trees, Wheat } from "lucide-react";
import heroImage from "@/assets/taupinieres-ligne.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Wassy",
  postalCode: "52130",
  region: "Haute-Marne",
  slug: "/taupes-wassy",
  title: "Taupier à Wassy (52) : piégeage de taupes | Devis gratuit",
  description:
    "Pelouse, potager ou champ abîmé par les taupes à Wassy ? Un piégeur agréé s'en occupe, sans produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Jardins, prés et pâtures",
    text: "Des taupinières dans la pelouse ou dans le pré des chevaux ? Je piège la taupe dans sa galerie, sans produit et sans risque pour vos animaux.",
    highlight: "Sans produit : sûr près des animaux",
    signsLabel: "Prés et pâtures : pourquoi les taupinières posent problème",
    image: heroImage,
    imageAlt: "Une rangée de taupinières de terre fraîche sur une pelouse",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["fontanive", "bromann", "rigny"],
  why: {
    title: "Pourquoi les taupes s'installent-elles autour de Wassy ?",
    intro: "Entre la Blaise, les étangs et les bois du Der, Wassy est entourée de terres humides. Les taupes y trouvent tout ce qu'il leur faut.",
    items: [
      { icon: Droplets, title: "La vallée de la Blaise", text: "une terre fraîche et souple, riche en vers." },
      { icon: Sprout, title: "Des prés partout", text: "pâtures et prairies de fauche, où les galeries s'étendent librement." },
      { icon: Trees, title: "Les lisières des bois", text: "vers Voillecomte, la forêt sert de réserve." },
      { icon: Home, title: "Des jardins en bord de champ", text: "les pavillons touchent souvent un pré." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Wassy ?",
    intro: "Dans un pré comme dans une pelouse, la méthode est la même : trouver la galerie qui sert, y poser un piège, et contrôler. Sans rien verser dans le sol.",
    steps: [
      { title: "Je fais le tour du terrain", text: "Je repère les monticules les plus frais et les galeries qui viennent du pré ou de la haie voisine." },
      { title: "Je piège les passages", text: "Des pièges mécaniques aux points de passage, signalés pour qu'aucun animal ne s'en approche." },
      { title: "Je relève et je retire", text: "À chaque contrôle, je vérifie l'activité, puis je reprends tout le matériel." },
    ],
    after: (
      <>
        Les saisons, les erreurs à éviter et les signes à repérer sont sur la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Du centre de Wassy aux villages de la Blaise, voici où je piège le plus.",
    items: [
      { icon: Church, title: "Le centre, près de la collégiale", text: "jardins de ville clos et cours plantées." },
      { icon: Droplets, title: "Le long de la Blaise", text: "jardins humides et prés en bord de rivière." },
      { icon: Home, title: "Les quartiers pavillonnaires", text: "pelouses et potagers, souvent en bord de champ." },
      { icon: Factory, title: "Les anciens ateliers", text: "talus et terrains enherbés autour des bâtiments." },
      { icon: Trees, title: "Brousseval, Attancourt, Montreuil-sur-Blaise", text: "grands terrains, vergers et pâtures." },
      { icon: Fence, title: "Vers Voillecomte et les bois", text: "prés à chevaux et jardins en lisière de forêt." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du nombre de galeries actives et des contrôles. Une pelouse et une pâture d'un hectare ne demandent pas le même travail.",
      "Je viens voir le terrain, puis vous avez le prix exact et le nombre de passages prévus, avant le premier piège.",
    ],
    aside: { icon: FileText, title: "Un grand terrain ?", text: "On peut commencer par la zone la plus touchée, puis élargir. Tout est écrit dans le devis." },
  },
  local: [
    {
      kind: "cards",
      target: true,
      title: "Prés et pâtures : pourquoi les taupinières posent problème",
      intro: "Dans un pré, une taupinière n'est pas qu'une question d'aspect.",
      items: [
        { icon: Wheat, title: "La terre dans le fourrage", text: "à la fauche, la terre des monticules se mélange à l'herbe et abîme sa qualité." },
        { icon: Tractor, title: "Le matériel", text: "les lames de faucheuse et de broyeur s'usent sur la terre et les cailloux remontés." },
        { icon: Footprints, title: "Les animaux", text: "un cheval peut se tordre un pied dans une galerie effondrée." },
        { icon: Sprout, title: "L'herbe", text: "les monticules étouffent la prairie et laissent la place aux mauvaises herbes." },
      ],
    },
    {
      kind: "list",
      title: "Pelouses de pavillon en bord de champ",
      intro: "Quand le jardin touche un pré, les taupes passent sous la clôture. Voici comment limiter leur retour.",
      items: [
        { title: "Traitez tôt", text: "une taupe qui arrive se piège vite ; un réseau installé demande plus de temps." },
        { title: "Surveillez la limite", text: "les nouveaux monticules apparaissent d'abord côté champ." },
        { title: "Parlez au voisin", text: "si le pré d'à côté est très touché, mieux vaut traiter les deux terrains." },
        { title: "Appelez dès la première", text: "une taupinière isolée, c'est souvent une seule taupe." },
      ],
    },
    {
      kind: "levels",
      title: "Quand les taupinières sortent-elles le plus à Wassy ?",
      intro: "La taupe creuse toute l'année, mais ses traces ne se voient pas pareil selon la saison.",
      items: [
        { title: "Fin d'hiver", text: "le sol dégèle, les taupinières apparaissent en série dans les prés." },
        { title: "Printemps", text: "saison des naissances : l'activité est forte et visible." },
        { title: "Été", text: "par temps sec, la taupe descend et se fait discrète." },
        { title: "Automne", text: "avec les pluies, les monticules reviennent dans les pelouses." },
      ],
    },
  ],
  call: {
    title: "Des taupes à Wassy ?",
    text: "Dites-moi si c'est une pelouse, un potager ou un pré, et sa surface : je vous propose une date.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Combien coûte un taupier à Wassy ?", answer: "Le devis est gratuit. Le prix dépend de la surface, des galeries et des contrôles nécessaires, et vous le connaissez avant toute pose." },
    { question: "Les pièges sont-ils dangereux pour mes chevaux ?", answer: "Non : ils sont posés dans la galerie, sous terre, et signalés. Je vous indique les zones à garder libres le temps du piégeage." },
    { question: "Peut-on piéger dans un grand pré ?", answer: "Oui. On commence par la zone la plus touchée et on avance. Le nombre de passages est prévu dans le devis." },
    { question: "Pourquoi les taupes reviennent-elles du champ voisin ?", answer: "Parce que les galeries passent sous les clôtures. Traiter tôt et surveiller la limite du terrain limite les retours." },
    { question: "Intervenez-vous autour de Wassy ?", answer: "Oui : Brousseval, Attancourt, Montreuil-sur-Blaise, Voillecomte, Louvemont, Valleret, Dommartin-le-Franc et les autres villages de la Blaise. Appelez le 07 65 25 67 92." },
  ],
  nearby: {
    intro: "De Wassy au Der, je piège dans tout le nord de la Haute-Marne.",
    links: [
      { label: "Taupier Saint-Dizier", to: "/taupes-saint-dizier" },
      { label: "Taupier Montier-en-Der", to: "/taupes-montier-en-der" },
      { label: "Taupier Joinville", to: "/taupes-joinville" },
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
    ],
    also: "Aussi à Wassy :",
    note: (
      <>
        Des racines rongées dans le potager ? Voyez plutôt la{" "}<Link to="/deratisation-wassy" className={textLink}>dératisation à Wassy</Link>.
      </>
    ),
  },
};

const TaupesWassy = () => <RodentTownPage town={town} />;

export default TaupesWassy;
