import { Link } from "react-router-dom";
import { Building2, Castle, Church, FileText, Home, MapPin, Ruler, Store, Wind } from "lucide-react";
import heroImage from "@/assets/pigeons-rebord.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Langres",
  postalCode: "52200",
  region: "Haute-Marne",
  slug: "/depigeonnisation-langres",
  title: "Entreprise de dépigeonnage à Langres (52) | Devis gratuit",
  description:
    "Des pigeons sur votre balcon ou votre toit à Langres ? Filets, pics, fils tendus : on protège votre bâtiment. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Remparts, centre ancien et quartiers",
    text: "Pigeons sur les corniches, fientes sur le rebord de la fenêtre ? À Langres, je protège maisons et immeubles en respectant la pierre et les façades anciennes.",
    highlight: "Des protections discrètes, sans tuer les oiseaux",
    signsLabel: "Une façade ancienne à protéger ? Ce que je vérifie avant",
    image: heroImage,
    imageAlt: "Deux pigeons posés sur le rebord d'une fenêtre ancienne",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["mathieu", "fontanive", "rigny"],
  why: {
    title: "Pourquoi les pigeons aiment-ils tant Langres ?",
    intro: "Une ville perchée, beaucoup de pierre et des monuments partout : les pigeons y trouvent un abri à chaque coin de rue.",
    items: [
      { icon: Castle, title: "Les remparts et les tours", text: "des creux dans la pierre et des rebords hors d'atteinte." },
      { icon: Church, title: "Les clochers et la cathédrale", text: "corniches, statues et sculptures où ils se reposent." },
      { icon: Home, title: "Les greniers des maisons anciennes", text: "tuiles déplacées et lucarnes qui ferment mal." },
      { icon: Wind, title: "Des recoins à l'abri du vent", text: "sur le plateau, les pigeons cherchent les creux abrités des façades." },
    ],
  },
  how: {
    title: "Comment éloigner les pigeons d'une maison ancienne ?",
    intro: "Sur la vieille pierre, on ne perce pas n'importe où. Je choisis la protection et les fixations selon le support.",
    steps: [
      { title: "Je regarde la façade de près", text: "Rebords, joints, pierre fragile ou non : je note où les pigeons se posent et ce que le mur supporte." },
      { title: "Je choisis une fixation adaptée", text: "Pics, fils tendus ou filet fin de couleur proche de la pierre : le dispositif doit se voir le moins possible." },
      { title: "Je vérifie après la pose", text: "Je contrôle que les pigeons ne se sont pas simplement reportés sur le rebord d'à côté." },
    ],
    after: (
      <>
        Dans le centre ancien, certaines façades ont des règles à respecter : je vous dis quand une autorisation est à demander. Plus de détails sur la page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Des remparts aux quartiers plus récents, voici les endroits de Langres où on m'appelle le plus.",
    items: [
      { icon: Church, title: "Autour de la cathédrale Saint-Mammès", text: "corniches, gouttières et façades en pierre de la vieille ville." },
      { icon: Castle, title: "Le long des remparts", text: "maisons adossées aux murs, tours et portes." },
      { icon: Building2, title: "La Citadelle", text: "immeubles, balcons et grands bâtiments." },
      { icon: Home, title: "Les Franchises", text: "pavillons, cheminées et toits de tuiles." },
      { icon: Store, title: "Saint-Gilles", text: "maisons de faubourg, toits et gouttières." },
      { icon: MapPin, title: "Les Fourches", text: "maisons et bâtiments, rebords et avancées de toit." },
    ],
  },
  price: {
    paragraphs: [
      "À Langres, beaucoup de façades demandent un travail en hauteur. Le prix dépend de la surface, du dispositif, de l'accès et du type de pierre.",
      "Vous recevez un devis gratuit et détaillé avant toute pose. Le nettoyage des fientes n'y figure que si vous le demandez.",
    ],
    aside: { icon: Ruler, title: "Des mesures prises sur place", text: "Je mesure les rebords et les ouvertures pour chiffrer au plus juste." },
  },
  local: [
    {
      kind: "dos",
      target: true,
      title: "Une façade ancienne à protéger ? Ce que je vérifie avant",
      intro: "Avant de poser quoi que ce soit sur une façade du centre de Langres, je fais le point avec vous.",
      yes: [
        { text: "Je regarde si la façade se trouve dans un secteur aux règles particulières." },
        { text: "Je privilégie les fixations qui n'abîment pas la pierre." },
        { text: "Je choisis des pics, des fils ou un filet de couleur discrète." },
        { text: "Je vous dis si l'accord de la copropriété ou de la mairie est nécessaire." },
      ],
      no: [
        { text: "Percer une pierre de taille sans savoir ce qu'elle supporte." },
        { text: "Fermer un trou sans vérifier qu'aucun oiseau n'est coincé dedans." },
        { text: "Poser un dispositif voyant là où un plus discret suffit." },
        { text: "Protéger un seul rebord et laisser les autres libres." },
      ],
    },
    {
      kind: "text",
      title: "Pourquoi les pigeons entrent dans les greniers l'hiver",
      paragraphs: [
        "Sur le plateau de Langres, les hivers sont froids et venteux. Les pigeons cherchent alors un abri : un grenier, un clocher, des combles mal fermés.",
        "Une tuile déplacée ou une lucarne cassée leur suffit. Mieux vaut fermer ces passages avant l'hiver, après avoir vérifié que personne n'est à l'intérieur.",
      ],
      aside: { icon: Home, title: "Un grenier occupé ?", text: "Je regarde s'il y a des nids, des œufs ou des jeunes avant de fermer l'accès." },
    },
    {
      kind: "list",
      title: "Ce que vous pouvez faire en attendant",
      intro: "Quelques gestes simples limitent le problème avant la pose.",
      items: [
        { title: "Ne plus nourrir", text: "le pain donné attire les pigeons de tout le quartier." },
        { title: "Fermer les poubelles", text: "et ramasser les restes sur la terrasse." },
        { title: "Ne pas balayer les fientes à sec", text: "humidifiez d'abord, avec gants et masque." },
        { title: "Prendre une photo de loin", text: "elle m'aide à préparer le devis." },
      ],
    },
  ],
  call: {
    title: "Des pigeons à Langres ?",
    text: "Dites-moi où ils se posent et si votre façade est ancienne : je vous propose la protection la plus discrète.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Langres ?", answer: "Il dépend de la surface, du dispositif, de la hauteur et de l'accès. Après ma visite, vous recevez un devis gratuit avec le prix exact." },
    { question: "Peut-on poser des pics sur une maison du centre ancien ?", answer: "Souvent oui, mais il faut d'abord vérifier les règles du secteur et l'état de la pierre. Je vous dis ce qui est possible avant de poser." },
    { question: "Un filet se voit-il beaucoup ?", answer: "Un filet fin, de couleur adaptée, se remarque peu à quelques mètres. On choisit la couleur ensemble avant la pose." },
    { question: "Des pigeons nichent dans mon grenier, que faire ?", answer: "Ne fermez pas tout de suite : des œufs ou des jeunes peuvent être dedans. Appelez-moi, je regarde avant de boucher l'accès." },
    { question: "Les dispositifs tuent-ils les oiseaux ?", answer: "Non. Pics, fils et filets les empêchent de se poser ou d'entrer, sans les blesser." },
    { question: "Intervenez-vous autour de Langres ?", answer: "Oui : Saints-Geosmes, Humes-Jorquenay, Champigny-lès-Langres, Peigney, Saint-Ciergues, Perrancey-les-Vieux-Moulins et tout le Pays de Langres. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je me déplace à Langres et dans tout le sud de la Haute-Marne.",
    links: [
      { label: "Dépigeonnage Chalindrey", to: "/depigeonnisation-chalindrey" },
      { label: "Dépigeonnage Nogent", to: "/depigeonnisation-nogent" },
      { label: "Dépigeonnage Bourbonne-les-Bains", to: "/depigeonnisation-bourbonne-les-bains" },
      { label: "Dépigeonnage Chaumont", to: "/depigeonnisation-chaumont" },
    ],
    also: "Un autre nuisible à Langres ?",
    note: (
      <>
        Des rats plutôt que des pigeons ? Voyez la page{" "}<Link to="/deratisation-langres" className={textLink}>dératisation à Langres</Link>.
      </>
    ),
  },
};

const DepigeonnisationLangres = () => <RodentTownPage town={town} />;

export default DepigeonnisationLangres;
