import { Link } from "react-router-dom";
import { Castle, FileText, Home, School, Snowflake, Store, Tent, TreeDeciduous, Trees, TrendingUp } from "lucide-react";
import heroImage from "@/assets/processionnaire-pin-langres.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "caterpillars",
  city: "Langres",
  postalCode: "52200",
  region: "Haute-Marne",
  slug: "/chenilles-processionnaires-langres",
  title: "Chenille processionnaire à Langres (52) | Destruction des nids",
  description:
    "Chenilles processionnaires à Langres ou sur le plateau ? Retrait des nids, écopièges et traitement bio, pour le pin comme pour le chêne. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Langres, le plateau et les lacs",
    text: "Un nid dans un pin, une toile grise sur un chêne, à Langres ou au bord des lacs ? Je retire les nids, je pose des écopièges et je traite au bon moment, avant que les chenilles ne descendent.",
    highlight: "Retrait des nids à la perche, à l'échelle ou en nacelle",
    signsLabel: "Pin ou chêne ? Comment les reconnaître",
    image: heroImage,
    imageAlt: "Nid de chenilles processionnaires accroché à une branche de pin",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["petitfourt", "soucelier", "muller"],
  why: {
    title: "Les chenilles processionnaires arrivent-elles à Langres ?",
    intro: "D'après le Département de la santé des forêts, le front de la processionnaire du pin se déplace de Chaumont vers le sud-est, en direction de Langres.",
    items: [
      { icon: TrendingUp, title: "Un front qui avance", text: "la processionnaire du pin gagne du terrain chaque année. Les premiers nids passent souvent inaperçus." },
      { icon: Snowflake, title: "Un plateau plus froid", text: "elle supporte moins bien le froid que celle du chêne, mais les hivers plus doux l'aident à s'installer." },
      { icon: TreeDeciduous, title: "Des forêts de feuillus", text: "les bois du plateau abritent des chênes, l'arbre de la processionnaire du chêne." },
      { icon: Tent, title: "Des lieux de vacances", text: "campings, gîtes et bases de loisirs se remplissent au printemps, au moment des processions." },
    ],
  },
  how: {
    title: "Comment agir contre les chenilles processionnaires à Langres ?",
    intro: "Quand l'insecte arrive, le traitement le plus efficace contre les chenilles processionnaires, c'est la destruction des premiers nids, avant qu'ils ne se multiplient.",
    steps: [
      { title: "Je retire les premiers nids", text: "Un ou deux nids dans un pin, c'est le bon moment : je les coupe et je les détruis avant la descente des chenilles." },
      { title: "Je surveille les chênes", text: "Au printemps, je traite les jeunes chenilles du chêne avec un produit biologique, puis je retire les toiles du tronc." },
      { title: "Je piège pour l'année suivante", text: "Des écopièges autour des pins pour les chenilles qui descendent, des pièges à phéromones l'été pour les papillons." },
    ],
    after: (
      <>
        Les deux espèces, leurs dangers et leur calendrier sont détaillés sur la page{" "}<Link to="/chenilles-processionnaires" className={textLink}>chenilles processionnaires en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "De la ville fortifiée aux lacs, voici où il faut surveiller les pins et les chênes autour de Langres.",
    items: [
      { icon: Castle, title: "Les jardins de Langres et des faubourgs", text: "un seul pin d'ornement suffit pour qu'un nid s'installe près de la maison." },
      { icon: Tent, title: "Les lacs et leurs campings", text: "lac de la Liez, lac de Charmes, lac de la Vingeanne : emplacements ombragés, plages et chemins de rive." },
      { icon: Trees, title: "Le Parc national de forêts", text: "chemins de randonnée sous les chênes, entre Langres et Châteauvillain." },
      { icon: Home, title: "Les villages du plateau", text: "Saints-Geosmes, Champigny-lès-Langres, Rolampont : pins de jardin et haies de chênes." },
      { icon: School, title: "Écoles et collèges", text: "cours et abords plantés, où les élèves passent chaque jour sous les arbres." },
      { icon: Store, title: "Hôtels, restaurants et sites touristiques", text: "terrasses et parkings plantés, où passent les visiteurs de la ville fortifiée." },
    ],
  },
  price: {
    paragraphs: [
      "À Langres, tout dépend souvent du moment où les nids sont repérés : un ou deux nids se retirent vite, un pin déjà couvert de nids demande plus de temps. La hauteur des arbres et la méthode comptent aussi.",
      "Le devis est gratuit et écrit : le prix est connu avant l'intervention.",
    ],
    aside: { icon: FileText, title: "Un devis écrit", text: "Il précise le nombre de nids, la méthode choisie, le matériel nécessaire et ce qui est compris." },
  },
  local: [
    {
      kind: "levels",
      target: true,
      title: "Pin ou chêne : comment les reconnaître autour de Langres ?",
      intro: "Regardez d'abord l'arbre, puis la forme du nid.",
      columns: "lg:grid-cols-2",
      items: [
        { title: "Dans un pin ou un cèdre", text: "Un nid blanc comme du coton, accroché en bout de branche et bien visible l'hiver : c'est la processionnaire du pin." },
        { title: "Contre le tronc d'un chêne", text: "Une toile grise, plate, souvent à hauteur d'homme, au printemps et en été : c'est la processionnaire du chêne." },
        { title: "Au sol, en file indienne", text: "À la fin de l'hiver, les chenilles du pin descendent pour s'enterrer. Ne les touchez pas." },
        { title: "Sur le tronc, la nuit", text: "Les chenilles du chêne montent manger les feuilles et redescendent au nid le matin." },
      ],
    },
    {
      kind: "dos",
      title: "Vous voyez une procession : les bons gestes",
      intro: "Quelques réflexes suffisent pour éviter les démangeaisons, chez vous comme chez votre chien.",
      yes: [
        { text: "Éloignez les enfants et tenez le chien en laisse." },
        { text: "Prenez une photo de loin pour me la montrer." },
        { text: "Rentrez le linge qui sèche près de l'arbre." },
        { text: "Si votre chien a touché une chenille, rincez-lui la bouche à l'eau et allez chez le vétérinaire en urgence." },
      ],
      no: [
        { text: "Écraser ou balayer les chenilles : leurs poils se dispersent." },
        { text: "Toucher le nid, même vide ou tombé au sol." },
        { text: "Utiliser un souffleur ou un jet d'eau puissant près des chenilles." },
        { text: "Brûler le nid dans l'arbre." },
      ],
    },
    {
      kind: "text",
      title: "Campings, gîtes et bases de loisirs autour des lacs",
      paragraphs: [
        "Les processions de la processionnaire du pin ont lieu à la fin de l'hiver et au printemps, au moment où les campings et les gîtes rouvrent. Un enfant qui joue au pied d'un pin ou un chien qui renifle une chenille, et la saison commence mal.",
        "Le plus sûr : un repérage des arbres pendant l'hiver, le retrait des nids, puis des écopièges posés avant l'arrivée des premiers vacanciers.",
      ],
      aside: { icon: Tent, title: "Un site qui accueille du public ?", text: "Je fais le tour de tous les arbres et je vous propose un plan sur l'année, avec les dates d'intervention." },
    },
  ],
  call: {
    title: "Un nid de chenilles processionnaires à Langres ?",
    text: "Décrivez-moi ce que vous voyez ou envoyez une photo prise de loin : on regarde ensemble ce qu'il faut faire, et quand.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix pour enlever un nid de chenilles processionnaires à Langres ?", answer: "Comptez sur un devis gratuit et écrit, établi après avoir vu les arbres : il tient compte du nombre de nids, de la hauteur et de la méthode choisie." },
    { question: "Qui appeler pour des chenilles processionnaires à Langres ?", answer: "Une entreprise qui a le matériel pour atteindre les nids et les détruire sans disperser les poils. Basé près de Chaumont, je viens à Langres et sur tout le plateau : appelez le 07 65 25 67 92, 7j/7 de 7h à 23h." },
    { question: "Y a-t-il des chenilles processionnaires à Langres ?", answer: "D'après le Département de la santé des forêts, le front de la processionnaire du pin se déplace de Chaumont vers Langres. Côté chêne, l'espèce est déjà signalée par endroits dans le département. Mieux vaut surveiller les arbres dès maintenant." },
    { question: "Le froid du plateau suffit-il à les arrêter ?", answer: "Non. La processionnaire du pin résiste moins au froid que celle du chêne, mais des hivers plus doux l'aident à progresser vers le nord. Celle du chêne, elle, supporte très bien le froid." },
    { question: "Je tiens un camping ou un gîte : que faire ?", answer: "Faites repérer les arbres pendant l'hiver. Les nids de pin se retirent avant la fin de l'hiver et les écopièges se posent avant les processions, donc avant l'ouverture de la saison." },
    { question: "Mon chien a touché une chenille processionnaire, que faire ?", answer: "Rincez-lui la bouche à l'eau, sans frotter, et allez chez le vétérinaire en urgence. Une langue qui gonfle ou un chien qui bave beaucoup sont des signes à ne pas laisser passer." },
    { question: "Intervenez-vous autour de Langres ?", answer: "Oui : Saints-Geosmes, Chalindrey, Rolampont, Hûmes-Jorquenay, Peigney, Champigny-lès-Langres, Perrancey-les-Vieux-Moulins, Val-de-Meuse, Fayl-Billot et les villages du plateau. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Basé près de Chaumont, je viens à Langres, sur tout le plateau et autour des lacs.",
    links: [
      { label: "Chenilles processionnaires Chaumont", to: "/chenilles-processionnaires-chaumont" },
      { label: "Chenilles processionnaires Saint-Dizier", to: "/chenilles-processionnaires-saint-dizier" },
      { label: "Chenilles processionnaires Haute-Marne", to: "/chenilles-processionnaires" },
    ],
    also: "Un autre nuisible à Langres ?",
    note: (
      <>
        Des taupinières dans la pelouse plutôt que des chenilles ? Voyez la page{" "}<Link to="/taupes-langres" className={textLink}>taupier à Langres</Link>.
      </>
    ),
  },
};

const ChenillesProcessionnairesLangres = () => <RodentTownPage town={town} />;

export default ChenillesProcessionnairesLangres;
