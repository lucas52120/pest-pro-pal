import { Link } from "react-router-dom";
import { Building2, Camera, FileText, Home, Landmark, School, TreeDeciduous, TreePine, Trees, TrendingUp, Wind } from "lucide-react";
import heroImage from "@/assets/processionnaire-pin-ciel.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "caterpillars",
  city: "Chaumont",
  postalCode: "52000",
  region: "Haute-Marne",
  slug: "/chenilles-processionnaires-chaumont",
  title: "Chenilles processionnaires à Chaumont (52) | Retrait des nids",
  description:
    "Nid de chenilles processionnaires à Chaumont ? Installé à quelques minutes, je retire les nids des pins et des chênes et je pose des écopièges. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Jardins, écoles, parcs et lisières de forêt",
    text: "Un nid blanc dans un pin de Brottes, des chenilles en file indienne dans une cour d'école ? Installé à quelques minutes de Chaumont, je retire les nids, je pose des écopièges et je traite au bon moment.",
    highlight: "Installé à quelques minutes, intervention à la perche, à l'échelle ou en nacelle",
    signsLabel: "Pin ou chêne ? Les signes qui aident",
    image: heroImage,
    imageAlt: "Nid de chenilles processionnaires dans un pin, sur fond de ciel bleu",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["genest", "jc", "mathieu"],
  why: {
    title: "Pourquoi voit-on des chenilles processionnaires à Chaumont ?",
    intro: "D'après le Département de la santé des forêts, les signalements de processionnaire du pin se confirment autour de Chaumont.",
    items: [
      { icon: TrendingUp, title: "Un insecte qui remonte vers le nord", text: "aidée par des hivers plus doux, la processionnaire du pin gagne la Haute-Marne par l'ouest et le sud depuis 2018." },
      { icon: TreePine, title: "Des pins dans les jardins", text: "pins noirs, pins sylvestres et cèdres plantés près des maisons sont les arbres qu'elle préfère." },
      { icon: TreeDeciduous, title: "Des bois de feuillus tout autour", text: "la ville est entourée de bois où pousse le chêne, l'arbre de la processionnaire du chêne." },
      { icon: Wind, title: "Des poils qui voyagent", text: "le vent emporte les poils urticants d'un jardin à l'autre, même quand on ne voit aucune chenille." },
    ],
  },
  how: {
    title: "Comment se débarrasser des chenilles processionnaires à Chaumont ?",
    intro: "Destruction des nids, traitement biologique, écopièges : on ne fait pas la même chose en décembre et en juin. Le principe reste le même : repérer, retirer, puis empêcher le retour.",
    steps: [
      { title: "Je retire les nids des pins", text: "De l'automne à la fin de l'hiver, je coupe les nids au bout des branches et je les détruis, avant que les chenilles ne descendent." },
      { title: "Je traite les chênes au printemps", text: "Sur les jeunes chenilles du chêne, un traitement biologique, puis le retrait des toiles collées au tronc." },
      { title: "Je bloque les processions", text: "Un écopiège autour du tronc capture les chenilles du pin qui descendent s'enterrer, au lieu de les laisser dans le jardin." },
    ],
    after: (
      <>
        Pour tout savoir sur les deux espèces et leur calendrier, voyez la page{" "}<Link to="/chenilles-processionnaires" className={textLink}>chenilles processionnaires en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Partout où un pin ou un chêne pousse près de l'endroit où l'on vit, joue ou se promène à Chaumont.",
    items: [
      { icon: Home, title: "Brottes et Chamarandes-Choignes", text: "pavillons avec jardin, où un pin ou un cèdre pousse souvent près de la terrasse." },
      { icon: School, title: "Écoles et crèches", text: "cours plantées d'arbres, où les enfants ramassent tout ce qu'ils trouvent au sol." },
      { icon: Landmark, title: "Le Boulingrin et les squares", text: "promenades et espaces verts où passent les familles et les chiens." },
      { icon: Trees, title: "Les chemins en lisière de bois", text: "sentiers de promenade autour de la ville, bordés de chênes." },
      { icon: Building2, title: "La Vendue et la Dame Huguenotte", text: "haies, parkings et espaces verts autour des bureaux et des entrepôts." },
      { icon: Landmark, title: "Cimetières et terrains de sport", text: "des lieux publics souvent plantés d'arbres, où la commune doit protéger le public." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend du nombre de nids, de leur hauteur et de la méthode. Un nid à portée de perche dans un petit pin de Brottes ne demande pas le même travail qu'un grand pin où il faut une nacelle.",
      "Le devis est gratuit et écrit : vous savez tout avant de vous engager.",
    ],
    aside: { icon: FileText, title: "Un devis écrit", text: "Le nombre de nids, la méthode, le matériel pour les atteindre et ce qui est compris : tout y est." },
  },
  local: [
    {
      kind: "list",
      target: true,
      title: "Pin ou chêne : que voyez-vous ?",
      intro: "L'arbre et la forme du nid suffisent presque toujours à reconnaître l'espèce.",
      items: [
        { title: "Une boule blanche et soyeuse au bout d'une branche de pin", text: "un nid de processionnaire du pin, visible de l'automne au printemps." },
        { title: "Des chenilles en file indienne sur la pelouse ou le trottoir", text: "des chenilles du pin qui descendent s'enterrer, à la fin de l'hiver." },
        { title: "Une toile grise collée contre le tronc d'un chêne", text: "un nid de processionnaire du chêne, de mai à l'été." },
        { title: "Un pin dont les aiguilles sont rongées", text: "les chenilles mangent le feuillage : cherchez les nids au bout des branches." },
        { title: "Des démangeaisons après un passage au jardin", text: "des poils urticants peuvent être là, même sans chenille visible." },
      ],
      aside: { icon: Camera, title: "Envoyez-moi une photo", text: "Prise depuis le sol, sans vous approcher : elle me suffit pour reconnaître l'espèce et préparer le bon matériel." },
    },
    {
      kind: "compare",
      title: "Jardin privé ou lieu public : ce qui change à Chaumont",
      intro: "On ne traite pas un pin de jardin comme les arbres d'une cour d'école.",
      heads: ["Chez un particulier", "Commune, école ou entreprise"],
      rows: [
        { label: "Qui décide", left: "Le propriétaire du terrain.", right: "La mairie, la direction ou le gestionnaire du site." },
        { label: "Ce qui presse", left: "Protéger les enfants et le chien avant les processions.", right: "Éviter que le public passe sous les nids : cours, aires de jeux, chemins." },
        { label: "Ce que je propose", left: "Le retrait des nids et un écopiège sur les arbres touchés.", right: "Un repérage de tous les arbres, puis un plan sur l'année." },
        { label: "Le bon moment", left: "Avant la fin de l'hiver pour le pin.", right: "Avant les processions et les beaux jours, quand les lieux se remplissent." },
      ],
    },
    {
      kind: "text",
      title: "Écoles, crèches et communes autour de Chaumont",
      paragraphs: [
        "Depuis le décret du 25 avril 2022, les chenilles processionnaires du pin et du chêne sont classées parmi les espèces nuisibles à la santé humaine. Les lieux qui accueillent des enfants sont les premiers concernés : ce sont eux qui touchent le plus souvent les chenilles.",
        "Pour une commune ou une école, je fais le tour des arbres, je repère les nids et je propose un calendrier : retrait des nids l'hiver, écopièges avant les processions, traitement biologique au bon moment.",
      ],
      aside: { icon: Landmark, title: "Pour une collectivité", text: (
        <>
          Voyez aussi la page{" "}<Link to="/deratisation-collectivites" className={textLink}>communes et collectivités</Link> : rongeurs et chenilles peuvent être suivis ensemble.
        </>
      ) },
    },
  ],
  call: {
    title: "Un nid de chenilles processionnaires à Chaumont ?",
    text: "Envoyez-moi une photo du nid ou décrivez ce que vous voyez : je vous dis quoi faire en attendant, et quand je peux passer.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix pour enlever un nid de chenilles processionnaires à Chaumont ?", answer: "Il dépend du nombre de nids, de leur hauteur et de la méthode : perche, échelle ou nacelle. Vous recevez un devis gratuit et écrit avant toute intervention." },
    { question: "Qui appeler pour un nid de chenilles processionnaires à Chaumont ?", answer: "Une entreprise équipée pour travailler en hauteur, en tenue de protection. Installé à Semoutiers-Montsaon, à quelques minutes de Chaumont, je réponds 7j/7 de 7h à 23h au 07 65 25 67 92. Une photo du nid prise depuis le sol m'aide à préparer le passage." },
    { question: "Y a-t-il des chenilles processionnaires à Chaumont ?", answer: "Oui. D'après le Département de la santé des forêts, les signalements de processionnaire du pin se confirment autour de Chaumont. La processionnaire du chêne est elle aussi présente par endroits en Haute-Marne." },
    { question: "Quand faut-il intervenir ?", answer: "Pour la processionnaire du pin, de l'automne à la fin de l'hiver, avant que les chenilles ne descendent en procession. Pour celle du chêne, au printemps, sur les jeunes chenilles, puis en retirant les nids du tronc." },
    { question: "Mon enfant a touché une chenille, que faire ?", answer: "Ne frottez pas. Une douche tiède et des vêtements propres, puis lavez les habits portés à part. Si les yeux sont touchés, rincez abondamment et consultez un médecin. En cas de gêne pour respirer ou de gonflement du visage, appelez le 15." },
    { question: "La mairie peut-elle demander de retirer les nids ?", answer: "Depuis 2022, les chenilles processionnaires sont classées nuisibles à la santé humaine. Le préfet peut fixer des mesures de lutte, et le maire peut s'appuyer dessus pour demander aux propriétaires d'agir. Renseignez-vous auprès de votre mairie." },
    { question: "Intervenez-vous autour de Chaumont ?", answer: "Oui : Chamarandes-Choignes, Brethenay, Condes, Riaucourt, Treix, Jonchery, Euffigneix, Verbiesles, Luzy-sur-Marne, Semoutiers-Montsaon et les autres communes. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Installé à Semoutiers-Montsaon, aux portes de Chaumont, j'interviens contre les chenilles processionnaires dans toute la Haute-Marne.",
    links: [
      { label: "Chenilles processionnaires Langres", to: "/chenilles-processionnaires-langres" },
      { label: "Chenilles processionnaires Saint-Dizier", to: "/chenilles-processionnaires-saint-dizier" },
      { label: "Chenilles processionnaires Haute-Marne", to: "/chenilles-processionnaires" },
    ],
    also: "Un autre nuisible à Chaumont ?",
    note: (
      <>
        Un nid de guêpes ou de frelons dans un arbre ? Voyez la page{" "}<Link to="/guepes-frelons-chaumont" className={textLink}>guêpes et frelons à Chaumont</Link>.
      </>
    ),
  },
};

const ChenillesProcessionnairesChaumont = () => <RodentTownPage town={town} />;

export default ChenillesProcessionnairesChaumont;
