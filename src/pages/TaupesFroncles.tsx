import { Link } from "react-router-dom";
import { Factory, FileText, Home, Key, Landmark, Sprout, Train, Trees, Waves } from "lucide-react";
import heroImage from "@/assets/taupinieres.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Froncles",
  postalCode: "52320",
  region: "Haute-Marne",
  slug: "/taupes-froncles",
  title: "Taupier à Froncles (52) : piégeage de taupes",
  description:
    "Des taupes à Froncles, Buxières ou Provenchères ? Un piégeur agréé s'occupe de votre terrain, sans produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Froncles, Buxières, Provenchères",
    text: "Des taupinières dans la pelouse ou dans le pré au bord du canal ? Je vérifie que c'est bien une taupe, puis je piège, sans aucun produit.",
    highlight: "Sans produit chimique, près de l'eau comme ailleurs",
    signsLabel: "Taupe ou campagnol ? Les indices au jardin",
    image: heroImage,
    imageAlt: "Taupinière de terre noire au milieu d'une pelouse couverte de feuilles",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["bromann", "soucelier", "coustillet"],
  why: {
    title: "Pourquoi des taupes autour de Froncles ?",
    intro: "Entre la Marne, le canal et les coteaux, Froncles a des sols de vallée frais et riches. Les taupes y vivent bien, du centre aux villages.",
    items: [
      { icon: Waves, title: "La Marne et le canal", text: "des terres fraîches et souples tout au long de l'année." },
      { icon: Sprout, title: "Des prés au bord de l'eau", text: "des galeries qui s'étendent loin, sans obstacle." },
      { icon: Home, title: "Des maisons avec jardin", text: "pelouses et potagers qui touchent souvent un pré." },
      { icon: Factory, title: "Des terrains en friche", text: "autour des anciens sites, où personne ne dérange les taupes." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Froncles ?",
    intro: "Avant de piéger, je regarde les monticules de près : près de l'eau, le campagnol fait aussi des dégâts, et il ne se traite pas comme une taupe.",
    steps: [
      { title: "Je confirme la taupe", text: "Forme des monticules, trous ouverts ou non, plantes rongées : je vérifie l'animal." },
      { title: "Je piège les galeries actives", text: "Des pièges mécaniques, sans produit, aux passages les plus fréquentés." },
      { title: "Je contrôle et je retire", text: "Je relève les pièges à chaque visite, puis je reprends tout le matériel." },
    ],
    after: (
      <>
        Pour mieux connaître les taupes et leurs habitudes, voyez la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Du centre de Froncles aux villages voisins, voici où je piège le plus.",
    items: [
      { icon: Landmark, title: "Le centre de Froncles", text: "jardins de maisons, pelouses et potagers." },
      { icon: Train, title: "Le secteur de la gare", text: "talus et jardins le long des voies." },
      { icon: Factory, title: "Les anciens sites métallurgiques", text: "terrains enherbés et friches." },
      { icon: Waves, title: "Le canal et la halte fluviale", text: "berges, prés et jardins en bord d'eau." },
      { icon: Home, title: "Buxières-lès-Froncles", text: "maisons de village et grands terrains." },
      { icon: Trees, title: "Provenchères-sur-Marne", text: "vergers, prés et jardins en pente." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, de l'étendue des galeries et du nombre de contrôles.",
      "Je viens voir le terrain, puis vous avez le prix exact avant le premier piège.",
    ],
    aside: { icon: FileText, title: "Une maison à vendre ?", text: "On peut traiter rapidement la pelouse avant les visites. Dites-le-moi à l'appel." },
  },
  local: [
    {
      kind: "compare",
      target: true,
      title: "Taupe ou campagnol ? Les indices au jardin",
      intro: "Au bord de l'eau, les deux se rencontrent. Voici comment les distinguer avant de m'appeler.",
      heads: ["La taupe", "Le campagnol"],
      rows: [
        { label: "Les monticules", left: "Hauts, ronds, de terre fine.", right: "Bas et plats, souvent avec un trou ouvert." },
        { label: "Les plantes", left: "Soulevées, mais pas mangées.", right: "Racines et bulbes rongés, plantes qui fanent d'un coup." },
        { label: "Les galeries", left: "Profondes, invisibles en surface.", right: "Juste sous l'herbe, parfois des chemins à l'air libre." },
        { label: "La solution", left: "Le piégeage dans la galerie.", right: "Un traitement de rongeur." },
      ],
      after: (
        <>
          Des plantes rongées ? Voyez plutôt la{" "}<Link to="/deratisation-froncles" className={textLink}>dératisation à Froncles</Link>.
        </>
      ),
    },
    {
      kind: "text",
      title: "Maison fermée ou à vendre : une pelouse à garder présentable",
      paragraphs: [
        "Une maison inoccupée, c'est un jardin où personne ne voit la taupe arriver. En quelques semaines, la pelouse peut être couverte de monticules juste avant une visite.",
        "Je peux intervenir sans votre présence, avec un accès au jardin, et vous tenir au courant après chaque contrôle.",
      ],
      aside: { icon: Key, title: "Vous êtes loin ?", text: "Un voisin ou l'agence peut m'ouvrir : je m'occupe du reste." },
    },
    {
      kind: "levels",
      title: "Les saisons de la taupe à Froncles",
      intro: "Elle creuse toute l'année, mais pas avec la même intensité.",
      items: [
        { title: "Printemps", text: "naissances et forte activité : les monticules se multiplient." },
        { title: "Été", text: "les jeunes cherchent un territoire ; par temps sec, l'activité descend." },
        { title: "Automne", text: "le sol se ramollit : les taupinières reviennent dans les pelouses." },
        { title: "Hiver", text: "la taupe continue ; près du canal, le sol gèle moins vite." },
      ],
    },
  ],
  call: {
    title: "Des taupes à Froncles ?",
    text: "Dites-moi si c'est une pelouse, un potager ou un pré : je vous propose une date.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Combien coûte un taupier à Froncles ?", answer: "C'est sur devis gratuit : le prix dépend de la surface, des galeries et des contrôles prévus." },
    { question: "Comment savoir si c'est une taupe ou un campagnol ?", answer: "La taupe fait des monticules hauts et ronds et ne mange pas les plantes. Le campagnol ronge racines et bulbes, et laisse des trous ouverts." },
    { question: "Pouvez-vous intervenir dans une maison inoccupée ?", answer: "Oui, avec un accès au jardin. Je vous préviens après chaque contrôle." },
    { question: "Les pièges sont-ils sans danger près du canal ?", answer: "Ce sont des pièges mécaniques, sans produit, posés dans la galerie et signalés. Rien ne part dans l'eau." },
    { question: "Intervenez-vous autour de Froncles ?", answer: "Oui : Vouécourt, Vignory, Gudmont-Villiers, Donjeux, Rouvroy-sur-Marne, Doulaincourt-Saucourt, Soncourt-sur-Marne et les villages voisins. Un seul numéro : 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Entre Chaumont et Joinville, je piège dans toute la vallée.",
    links: [
      { label: "Taupier Bologne", to: "/taupes-bologne" },
      { label: "Taupier Joinville", to: "/taupes-joinville" },
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
      { label: "Taupier Saint-Dizier", to: "/taupes-saint-dizier" },
    ],
    also: "Aussi à Froncles :",
    note: (
      <>
        Tout sur les taupes et les erreurs à éviter : page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
};

const TaupesFroncles = () => <RodentTownPage town={town} />;

export default TaupesFroncles;
