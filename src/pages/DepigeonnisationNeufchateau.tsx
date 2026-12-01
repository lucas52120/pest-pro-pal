import { Link } from "react-router-dom";
import { Building2, Church, FileText, Home, Landmark, SprayCan, Trees, Waves } from "lucide-react";
import heroImage from "@/assets/pigeon-hero.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Neufchâteau",
  postalCode: "88300",
  region: "Vosges",
  slug: "/depigeonnisation-neufchateau",
  title: "Entreprise de dépigeonnage à Neufchâteau (88) | Devis gratuit",
  description:
    "Marre des pigeons sur votre toit à Neufchâteau ? Des protections adaptées à votre bâtiment, sans les tuer. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Centre ancien, maisons et bâtiments",
    text: "Des pigeons sur la corniche ou dans le grenier ? À Neufchâteau, je protège les façades anciennes et les maisons, sans tuer les oiseaux.",
    highlight: "Des protections discrètes pour le centre ancien",
    signsLabel: "Centre ancien : comment protéger sans abîmer ?",
    image: heroImage,
    imageAlt: "Pigeon posé devant une lucarne, sur un toit de tuiles",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["rigny", "bromann", "jc"],
  why: {
    title: "Pourquoi les pigeons s'installent-ils à Neufchâteau ?",
    intro: "Une ville ancienne entre la Meuse et le Mouzon : de vieilles façades, des clochers et de l'eau.",
    items: [
      { icon: Landmark, title: "Les hôtels particuliers", text: "façades sculptées, corniches et balcons en pierre." },
      { icon: Church, title: "Les églises", text: "Saint-Nicolas et Saint-Christophe, avec leurs clochers." },
      { icon: Waves, title: "La Meuse et le Mouzon", text: "de l'eau et des berges tranquilles." },
      { icon: Home, title: "Les maisons anciennes", text: "greniers, lucarnes et tuiles qui bougent." },
    ],
  },
  how: {
    title: "Comment éloigner les pigeons d'une façade ancienne ?",
    intro: "Sur une façade sculptée, je pose ce qui protège en se voyant le moins possible.",
    steps: [
      { title: "Je repère les perchoirs", text: "Corniches, sculptures, appuis : je regarde où se posent les pigeons." },
      { title: "Je choisis le plus discret", text: "Fils tendus très fins, pics fins ou filet de couleur proche de la pierre." },
      { title: "Je fixe sans abîmer", text: "Je choisis les fixations selon la pierre, et je vous préviens si une autorisation est nécessaire." },
    ],
    after: (
      <>
        Plus d'infos sur les dispositifs : page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage</Link>.
      </>
    ),
  },
  where: {
    intro: "Voici les secteurs de Neufchâteau où j'interviens le plus.",
    items: [
      { icon: Landmark, title: "La place Jeanne-d'Arc", text: "façades, commerces et rebords." },
      { icon: Church, title: "Autour de l'église Saint-Nicolas", text: "maisons anciennes et corniches." },
      { icon: Home, title: "Le quartier des Tanneries", text: "maisons et dépendances." },
      { icon: Waves, title: "Les bords de la Meuse", text: "maisons et bâtiments près de l'eau." },
      { icon: Trees, title: "Les bords du Mouzon", text: "maisons, jardins et granges." },
      { icon: Building2, title: "Les quartiers récents", text: "immeubles, balcons et pavillons." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du dispositif, de la hauteur et de l'accès. Une façade ancienne demande parfois plus de soin pour les fixations.",
      "Le devis est gratuit et précise le dispositif choisi, pour que vous puissiez le montrer à la mairie si besoin.",
    ],
    aside: { icon: FileText, title: "Un devis détaillé", text: "Le dispositif, la couleur et les fixations." },
  },
  local: [
    {
      kind: "dos",
      target: true,
      title: "Centre ancien : comment protéger sans abîmer ?",
      intro: "Le centre de Neufchâteau a des règles de façade particulières. Quelques principes avant de poser.",
      yes: [
        { text: "Vérifier auprès de la mairie si une autorisation est nécessaire." },
        { text: "Choisir des dispositifs de couleur discrète." },
        { text: "Fixer dans les joints plutôt que dans la pierre, quand c'est possible." },
      ],
      no: [
        { text: "Percer une pierre sculptée." },
        { text: "Poser un filet voyant sur une façade protégée sans accord." },
        { text: "Laisser les fientes s'accumuler sur les sculptures." },
      ],
    },
    {
      kind: "text",
      title: "Ce que les fientes font à la pierre",
      paragraphs: [
        "Les fientes sont acides. Sur la pierre calcaire, elles creusent peu à peu et laissent des taches. Les sculptures et les corniches sont les plus touchées.",
        "Plus on attend, plus le nettoyage est délicat. Protéger les perchoirs tôt évite que les dégâts s'aggravent.",
      ],
      aside: { icon: SprayCan, title: "Nettoyage", text: "Sur demande, prévu au devis." },
    },
    {
      kind: "list",
      title: "Avant ma visite",
      intro: "Quelques informations m'aident à préparer le devis.",
      items: [
        { title: "Une photo de loin", text: "de la façade et des endroits salis." },
        { title: "Les nids", text: "signalez-les dès votre appel." },
        { title: "L'accès", text: "cour, toit, fenêtres : par où passer." },
        { title: "Le statut du bâtiment", text: "s'il est protégé ou en copropriété." },
      ],
    },
  ],
  call: {
    title: "Des pigeons à Neufchâteau ?",
    text: "Envoyez-moi une photo de la façade : je vous propose une protection discrète, adaptée à la pierre.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Neufchâteau ?", answer: "Il dépend de la surface, du dispositif, de la hauteur et de l'accès. Le devis est gratuit." },
    { question: "Vous intervenez à Neufchâteau, dans les Vosges ?", answer: "Oui, je me déplace à Neufchâteau et dans les communes autour." },
    { question: "Faut-il une autorisation pour poser des pics ?", answer: "Dans le centre ancien, ça peut être le cas. Renseignez-vous auprès de la mairie : je vous donne le détail du dispositif pour la demande." },
    { question: "Les fils tendus se voient-ils ?", answer: "Très peu : ce sont des fils fins tendus au-dessus du rebord. D'en bas, on les remarque à peine." },
    { question: "Les pigeons sont-ils tués ?", answer: "Non. Je les empêche de se poser ou d'entrer, sans les blesser." },
    { question: "Intervenez-vous autour de Neufchâteau ?", answer: "Oui : Rouceux, Rebeuville, Frebécourt, Coussey, Pompierre, Rollainville, Mont-lès-Neufchâteau et les autres communes autour. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je me déplace à Neufchâteau depuis la Haute-Marne voisine.",
    links: [
      { label: "Dépigeonnage Chaumont", to: "/depigeonnisation-chaumont" },
      { label: "Dépigeonnage Bourbonne-les-Bains", to: "/depigeonnisation-bourbonne-les-bains" },
      { label: "Dépigeonnage Joinville", to: "/depigeonnisation-joinville" },
      { label: "Dépigeonnage Langres", to: "/depigeonnisation-langres" },
    ],
    also: "Un autre nuisible à Neufchâteau ?",
    note: (
      <>
        Des rats plutôt que des pigeons ? Voyez la page{" "}<Link to="/deratisation-neufchateau" className={textLink}>dératisation à Neufchâteau</Link>.
      </>
    ),
  },
};

const DepigeonnisationNeufchateau = () => <RodentTownPage town={town} />;

export default DepigeonnisationNeufchateau;
