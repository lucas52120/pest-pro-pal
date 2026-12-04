import { Link } from "react-router-dom";
import { Building2, FileText, Home, Landmark, MapPin, School, Tent, TreeDeciduous, Trees } from "lucide-react";
import heroImage from "@/assets/processionnaire-sol.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "caterpillars",
  city: "Saint-Dizier",
  postalCode: "52100",
  region: "Haute-Marne",
  slug: "/chenilles-processionnaires-saint-dizier",
  title: "Chenilles processionnaires à Saint-Dizier (52) | Nids et pièges",
  description:
    "Chenilles processionnaires à Saint-Dizier ou près du lac du Der ? Retrait des nids de pin et de chêne, écopièges, traitement bio. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Saint-Dizier, le Der et le nord du département",
    text: "Des chenilles en file indienne dans le jardin, un nid dans un pin ou une toile sur un chêne ? À Saint-Dizier et autour du lac du Der, je retire les nids, je pose des écopièges et je traite au bon moment.",
    highlight: "Pin ou chêne, je reconnais l'espèce avant de choisir la méthode",
    signsLabel: "Pin ou chêne ? Voir les différences",
    image: heroImage,
    imageAlt: "Longue file de chenilles processionnaires sur un sol de terre et de cailloux",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["fontanive", "bromann", "yerli"],
  why: {
    title: "Pourquoi les chenilles processionnaires arrivent-elles à Saint-Dizier ?",
    intro: "Saint-Dizier touche la Marne, où le Département de la santé des forêts observe la progression de la processionnaire du pin vers le nord depuis 2015.",
    items: [
      { icon: MapPin, title: "À la limite de la Marne", text: "l'ouest de la Haute-Marne est touché depuis 2018, et l'insecte avance aussi dans la Marne voisine." },
      { icon: TreeDeciduous, title: "La forêt du Der", text: "une grande forêt de feuillus au sud de la ville, où le chêne est très présent." },
      { icon: Home, title: "Des quartiers de pavillons", text: "pins et cèdres plantés dans les jardins, les arbres préférés de la processionnaire du pin." },
      { icon: Tent, title: "Le lac du Der", text: "plages, campings et pistes cyclables sous les arbres, très fréquentés dès le printemps." },
    ],
  },
  how: {
    title: "Comment se débarrasser des chenilles processionnaires à Saint-Dizier ?",
    intro: "Pin ou chêne, le traitement contre les chenilles processionnaires change. Je commence toujours par reconnaître l'espèce, avant la destruction des nids.",
    steps: [
      { title: "Les nids des pins", text: "Je coupe les nids blancs au bout des branches et je les détruis, à la perche, à l'échelle ou en nacelle." },
      { title: "Les toiles des chênes", text: "Je traite les jeunes chenilles au printemps, puis je retire les toiles collées au tronc, urticantes même vides." },
      { title: "Les processions au sol", text: "Des écopièges autour des pins arrêtent les chenilles qui descendent, avant qu'elles n'arrivent dans le jardin." },
    ],
    after: (
      <>
        Dangers, calendrier et méthodes en détail : voyez la page{" "}<Link to="/chenilles-processionnaires" className={textLink}>chenilles processionnaires en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "En ville comme autour du lac, voici où les pins et les chênes demandent de la vigilance à Saint-Dizier.",
    items: [
      { icon: Home, title: "Gigny, La Noue et Marnaval", text: "maisons avec jardin, où un pin ou un cèdre pousse souvent près de la terrasse." },
      { icon: Building2, title: "Le Vert-Bois", text: "espaces verts au pied des immeubles, là où jouent les enfants." },
      { icon: Landmark, title: "Parcs, squares et bords de Marne", text: "promenades très fréquentées, par les familles comme par les chiens." },
      { icon: School, title: "Écoles et crèches", text: "cours et abords plantés d'arbres, où les enfants touchent tout ce qu'ils trouvent." },
      { icon: Tent, title: "Autour du lac du Der", text: "campings, plages et chemins, où l'on s'installe à l'ombre des arbres." },
      { icon: Trees, title: "La forêt du Der et les bois", text: "chemins de promenade sous les chênes, au sud de la ville." },
    ],
  },
  price: {
    paragraphs: [
      "Pour une destruction de nids, ce qui fait surtout varier le prix, c'est la hauteur : un pin de jardin se traite souvent à la perche ou à l'échelle, un grand chêne demande une nacelle. Le nombre de nids et la méthode comptent aussi.",
      "Le devis est gratuit et écrit, avant toute intervention.",
    ],
    aside: { icon: FileText, title: "Un devis écrit", text: "Nombre de nids, méthode, matériel pour les atteindre : vous savez tout avant de vous engager." },
  },
  local: [
    {
      kind: "compare",
      target: true,
      title: "Processionnaire du pin ou du chêne : les différences",
      intro: "Les deux espèces se rencontrent autour de Saint-Dizier. Elles ne se traitent pas de la même façon.",
      heads: ["Processionnaire du pin", "Processionnaire du chêne"],
      rows: [
        { label: "L'arbre", left: "Pins, parfois cèdres.", right: "Chênes." },
        { label: "Le nid", left: "Une boule blanche et soyeuse au bout des branches.", right: "Une toile grise et plate, collée au tronc ou aux grosses branches." },
        { label: "Quand on la voit", left: "Nids de l'automne au printemps, processions au sol à la fin de l'hiver.", right: "Chenilles de mai à l'été, qui montent et descendent le long du tronc." },
        { label: "Ce que je fais", left: "Retrait des nids, écopièges, pièges à phéromones l'été.", right: "Traitement biologique au printemps, puis retrait des toiles." },
      ],
    },
    {
      kind: "dos",
      title: "Des chenilles dans le jardin : à faire et à éviter",
      intro: "En attendant mon passage, ces gestes évitent la plupart des démangeaisons.",
      yes: [
        { text: "Gardez les enfants et le chien loin du pied de l'arbre." },
        { text: "Prenez le nid ou les chenilles en photo, de loin." },
        { text: "En cas de contact, douche tiède et vêtements propres, sans frotter la peau." },
        { text: "Prévenez vos voisins si l'arbre est près de la limite du terrain." },
      ],
      no: [
        { text: "Tondre ou passer le souffleur près des chenilles." },
        { text: "Couper un nid soi-même, surtout par temps de vent." },
        { text: "Brûler le nid dans l'arbre : les poils partent avec la fumée." },
        { text: "Laisser sécher le linge sous l'arbre touché." },
      ],
    },
    {
      kind: "text",
      title: "Campings et sites de loisirs autour du lac du Der",
      paragraphs: [
        "Autour du lac, on s'installe volontiers à l'ombre des arbres. Si un pin porte des nids, les processions de la fin de l'hiver et du printemps passent par les emplacements et les chemins.",
        "Pour un camping, une base de loisirs ou un gîte, je repère les arbres touchés pendant l'hiver, je retire les nids et je pose des écopièges avant l'ouverture de la saison.",
      ],
      aside: { icon: Tent, title: "Un plan pour la saison", text: "Un passage l'hiver pour les nids, des pièges avant les processions, et un point au printemps pour les chênes." },
    },
  ],
  call: {
    title: "Des chenilles processionnaires à Saint-Dizier ?",
    text: "Envoyez-moi une photo prise de loin, ou décrivez l'arbre et le nid : je vous dis quoi faire en attendant mon passage.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix pour enlever un nid de chenilles processionnaires à Saint-Dizier ?", answer: "Il dépend surtout de la hauteur des nids, de leur nombre et de la méthode. Le devis est gratuit et écrit, avant toute intervention." },
    { question: "Qui appeler pour un nid de chenilles processionnaires à Saint-Dizier ?", answer: "Une entreprise équipée pour la hauteur et la protection contre les poils urticants. J'interviens à Saint-Dizier, autour du lac du Der et dans tout le nord de la Haute-Marne : 07 65 25 67 92, 7j/7 de 7h à 23h." },
    { question: "Y a-t-il des chenilles processionnaires à Saint-Dizier ?", answer: "D'après le Département de la santé des forêts, l'ouest de la Haute-Marne est touché par la processionnaire du pin depuis 2018, et elle progresse aussi dans la Marne voisine. La processionnaire du chêne est présente par endroits dans le département." },
    { question: "Quelle différence entre la processionnaire du pin et celle du chêne ?", answer: "Celle du pin fait un nid blanc au bout des branches des pins et descend en procession à la fin de l'hiver. Celle du chêne tisse une toile grise contre le tronc des chênes, au printemps et en été. Leurs poils sont aussi urticants l'un que l'autre." },
    { question: "Quand faut-il poser un écopiège ?", answer: "Avant les premières processions de la processionnaire du pin, donc pendant l'hiver. Posé trop tard, il laisse passer les chenilles qui sont déjà descendues." },
    { question: "Peut-on brûler un nid de chenilles processionnaires ?", answer: "Non, pas dans l'arbre. C'est dangereux pour l'arbre et pour vous, et les poils urticants se dispersent avec la fumée. Le nid doit être coupé, mis en sac sans être secoué, puis détruit." },
    { question: "Intervenez-vous autour de Saint-Dizier ?", answer: "Oui : Bettancourt-la-Ferrée, Chancenay, Valcourt, Hallignicourt, Perthes, Villiers-en-Lieu, Eurville-Bienville, Chamouilley, Roches-sur-Marne et les autres communes. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je viens à Saint-Dizier, autour du lac du Der et dans tout le nord de la Haute-Marne.",
    links: [
      { label: "Chenilles processionnaires Chaumont", to: "/chenilles-processionnaires-chaumont" },
      { label: "Chenilles processionnaires Langres", to: "/chenilles-processionnaires-langres" },
      { label: "Chenilles processionnaires Haute-Marne", to: "/chenilles-processionnaires" },
    ],
    also: "Un autre nuisible à Saint-Dizier ?",
    note: (
      <>
        Un nid de guêpes ou de frelons plutôt que des chenilles ? Voyez la page{" "}<Link to="/guepes-frelons-saint-dizier" className={textLink}>guêpes et frelons à Saint-Dizier</Link>.
      </>
    ),
  },
};

const ChenillesProcessionnairesSaintDizier = () => <RodentTownPage town={town} />;

export default ChenillesProcessionnairesSaintDizier;
