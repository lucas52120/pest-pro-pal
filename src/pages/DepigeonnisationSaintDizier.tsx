import { Link } from "react-router-dom";
import { Building2, Factory, FileText, Home, SprayCan, Train, Trees, Utensils, Waves } from "lucide-react";
import heroImage from "@/assets/pigeons-toit.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Saint-Dizier",
  postalCode: "52100",
  region: "Haute-Marne",
  slug: "/depigeonnisation-saint-dizier",
  title: "Entreprise de dépigeonnage à Saint-Dizier (52)",
  description:
    "Les pigeons salissent vos fenêtres et vos toits à Saint-Dizier ? On protège votre bâtiment, sans leur faire de mal. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Immeubles, maisons et bâtiments d'activité",
    text: "Des fientes sur le balcon ou des pigeons dans un entrepôt ? À Saint-Dizier, je ferme les accès et je protège les rebords, sans tuer les oiseaux.",
    highlight: "Particuliers, bailleurs et entreprises",
    signsLabel: "Balcon ou bâtiment pro : quelle protection ?",
    image: heroImage,
    imageAlt: "Pigeons posés sur une lucarne et le bord d'un toit",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["coustillet", "jc", "yerli"],
  why: {
    title: "Pourquoi les pigeons se plaisent-ils à Saint-Dizier ?",
    intro: "Une grande ville, des immeubles, des bâtiments industriels et la Marne à côté : tout ce qu'il faut pour un pigeon.",
    items: [
      { icon: Building2, title: "Des balcons en série", text: "dans les grands immeubles, un balcon calme suffit pour nicher." },
      { icon: Factory, title: "Des bâtiments ouverts", text: "entrepôts et ateliers aux portes souvent ouvertes." },
      { icon: Waves, title: "La Marne et le canal", text: "de l'eau et des berges tout près." },
      { icon: Utensils, title: "Des miettes", text: "abords de commerces, cours et poubelles ouvertes." },
    ],
  },
  how: {
    title: "Comment se débarrasser des pigeons sur un balcon ?",
    intro: "Sur un balcon, la meilleure solution est souvent la plus simple : empêcher les pigeons d'y entrer.",
    steps: [
      { title: "Je regarde le balcon et ses voisins", text: "Si les balcons d'à côté sont libres, les pigeons iront juste un étage plus loin. Je vous le dis franchement." },
      { title: "Je pose un filet ou des pics", text: "Un filet ferme tout le balcon. Les pics protègent la rambarde et les rebords." },
      { title: "Je nettoie si c'est prévu", text: "Fientes, plumes et nids vides : j'enlève et je désinfecte si c'est au devis." },
    ],
    after: (
      <>
        Pour un bâtiment professionnel, voyez aussi la page{" "}<Link to="/deratisation-entreprises" className={textLink}>commerces et entreprises</Link>. Toutes les méthodes sont sur la page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage</Link>.
      </>
    ),
  },
  where: {
    intro: "Voici les quartiers de Saint-Dizier d'où viennent le plus souvent les appels.",
    items: [
      { icon: Building2, title: "Le Vert-Bois", text: "immeubles, balcons et loggias." },
      { icon: Home, title: "La Noue", text: "maisons, toits et cheminées." },
      { icon: Trees, title: "Gigny", text: "pavillons, garages et gouttières." },
      { icon: Factory, title: "Marnaval", text: "ateliers, hangars et charpentes métalliques." },
      { icon: Train, title: "Le secteur de la gare", text: "toits, auvents et bâtiments autour des voies." },
      { icon: Waves, title: "Les bords de la Marne et du canal", text: "maisons et bâtiments proches de l'eau." },
    ],
  },
  price: {
    paragraphs: [
      "Un balcon et un entrepôt n'ont rien à voir : le prix dépend de la surface, du dispositif, de la hauteur et de l'accès (échelle, nacelle).",
      "Le devis est gratuit et détaillé. Pour un bailleur ou une copropriété, je peux chiffrer plusieurs balcons à la fois.",
    ],
    aside: { icon: Building2, title: "Plusieurs logements ?", text: "Un devis commun évite que les pigeons passent d'un balcon protégé à celui d'à côté." },
  },
  local: [
    {
      kind: "compare",
      target: true,
      title: "Balcon ou bâtiment pro : quelle protection ?",
      intro: "Selon le lieu, je ne pose pas la même chose. Aucune de ces solutions ne tue les pigeons.",
      heads: ["Le lieu", "Ce que je pose"],
      rows: [
        { label: "Un balcon d'immeuble", left: "Les pigeons nichent dans un coin, derrière des pots ou un meuble.", right: "Un filet qui ferme le balcon, accroché sans abîmer la façade." },
        { label: "Une rambarde ou un rebord", left: "Ils se posent pour se reposer et salissent en dessous.", right: "Des pics inox ou des fils tendus." },
        { label: "Un entrepôt ou un atelier", left: "Ils entrent par les portes et dorment sur les poutres.", right: "Un filet sous la charpente ou devant les ouvertures." },
        { label: "Un auvent ou un quai", left: "Ils se posent sur les poutres et les gouttières.", right: "Des fils ou des pics sur les zones de pose." },
      ],
    },
    {
      kind: "text",
      title: "Pigeons dans un local pro : pourquoi agir vite",
      paragraphs: [
        "Dans un entrepôt ou un atelier, les fientes tombent sur la marchandise, les machines et le sol. Elles rendent les sols glissants et salissent les produits stockés.",
        "Plus les pigeons sont installés, plus ils reviennent. Fermer les accès tôt évite d'avoir à tout nettoyer plus tard.",
      ],
      aside: { icon: SprayCan, title: "Nettoyage du local", text: "Sur demande, j'enlève les fientes et je désinfecte les zones souillées." },
    },
    {
      kind: "list",
      title: "Bailleurs et copropriétés : comment s'organiser",
      intro: "Quand plusieurs logements sont touchés, un peu d'organisation fait gagner du temps.",
      items: [
        { title: "Plusieurs balcons touchés", text: "signalez-les tous : je peux les voir lors de la même visite." },
        { title: "Les parties communes", text: "toit, cage d'escalier, local poubelles : c'est au syndic ou au bailleur de décider." },
        { title: "Les locataires", text: "ils préviennent le propriétaire avant toute pose." },
        { title: "Les accès", text: "prévoir les clés des parties communes et du toit le jour de la visite." },
      ],
      aside: { icon: Building2, title: "Un syndic ?", text: (
        <>
          Voyez la page{" "}<Link to="/deratisation-coproprietes" className={textLink}>copropriétés et syndics</Link>.
        </>
      ) },
    },
  ],
  call: {
    title: "Des pigeons à Saint-Dizier ?",
    text: "Balcon, toit ou entrepôt : envoyez-moi une photo et je vous dis quelle protection convient.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Saint-Dizier ?", answer: "Il dépend de la surface, du dispositif, de la hauteur et de l'accès. Vous recevez un devis gratuit avec le prix exact avant toute pose." },
    { question: "Mon voisin nourrit les pigeons, que faire ?", answer: "C'est souvent la cause du problème. Une protection sur votre balcon aide, mais tant qu'il y a à manger, les pigeons restent dans le coin. Parlez-en au voisin ou au syndic." },
    { question: "Pouvez-vous protéger un entrepôt ou un atelier ?", answer: "Oui. Je pose des filets sous la charpente ou devant les ouvertures, selon la hauteur et l'activité du bâtiment." },
    { question: "Le filet abîme-t-il la façade ?", answer: "Il est tenu par des fixations discrètes. Dans une copropriété, je vérifie avec vous que la pose est autorisée." },
    { question: "Faut-il enlever les nids ?", answer: "Pas avant d'avoir vérifié l'espèce et l'absence d'œufs ou de jeunes. Signalez-les dès votre appel." },
    { question: "Intervenez-vous autour de Saint-Dizier ?", answer: "Oui : Bettancourt-la-Ferrée, Chancenay, Valcourt, Hallignicourt, Perthes, Eurville-Bienville, Chamouilley, Roches-sur-Marne et tout le nord haut-marnais. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je me déplace à Saint-Dizier et dans tout le nord de la Haute-Marne.",
    links: [
      { label: "Dépigeonnage Wassy", to: "/depigeonnisation-wassy" },
      { label: "Dépigeonnage Joinville", to: "/depigeonnisation-joinville" },
      { label: "Dépigeonnage Montier-en-Der", to: "/depigeonnisation-montier-en-der" },
      { label: "Dépigeonnage Vitry-le-François", to: "/depigeonnisation-vitry-le-francois" },
    ],
    also: "Un autre nuisible à Saint-Dizier ?",
    note: (
      <>
        Des guêpes plutôt que des pigeons ? Voyez la page{" "}<Link to="/guepes-frelons-saint-dizier" className={textLink}>nid de guêpes à Saint-Dizier</Link>.
      </>
    ),
  },
};

const DepigeonnisationSaintDizier = () => <RodentTownPage town={town} />;

export default DepigeonnisationSaintDizier;
