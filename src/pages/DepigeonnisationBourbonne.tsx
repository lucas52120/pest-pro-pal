import { Link } from "react-router-dom";
import { Bath, Building, Calendar, FileText, Landmark, MapPin, SprayCan, Trees, Utensils, Waves } from "lucide-react";
import heroImage from "@/assets/pigeon-hero.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Bourbonne-les-Bains",
  postalCode: "52400",
  region: "Haute-Marne",
  slug: "/depigeonnisation-bourbonne-les-bains",
  title: "Entreprise de dépigeonnage à Bourbonne-les-Bains (52)",
  description:
    "Pigeons et fientes à Bourbonne-les-Bains ? Gardez balcons et façades propres : filets et pics sur mesure. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Hôtels, résidences et maisons",
    text: "Des fientes devant l'entrée de l'hôtel ou sur le balcon de la résidence ? À Bourbonne-les-Bains, je protège les façades pour que les pigeons aillent ailleurs, sans les tuer.",
    highlight: "Des façades propres pour accueillir les curistes",
    signsLabel: "Hôtel, résidence ou maison : que protéger en premier ?",
    image: heroImage,
    imageAlt: "Pigeon posé devant une lucarne, sur un toit de tuiles",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["fontanive", "jc", "mathieu"],
  why: {
    title: "Pourquoi les pigeons aiment-ils Bourbonne ?",
    intro: "Une ville thermale, des promeneurs, des terrasses : les pigeons y trouvent à manger et des façades pour se poser.",
    items: [
      { icon: Bath, title: "Le quartier thermal", text: "beaucoup de passage et de miettes." },
      { icon: Building, title: "Des hôtels et des résidences", text: "balcons, enseignes et rebords en série." },
      { icon: Landmark, title: "Le vieux bourg", text: "façades anciennes autour de la Porte-Galon." },
      { icon: Utensils, title: "Des terrasses", text: "restes de repas et pain donné aux oiseaux." },
    ],
  },
  how: {
    title: "Comment garder une façade propre ?",
    intro: "Pour un hôtel ou une résidence, les fientes donnent une mauvaise image. Le but : que les pigeons ne s'arrêtent plus.",
    steps: [
      { title: "Je repère les endroits salis", text: "Entrée, enseigne, balcons, rebords : là où les fientes tombent sur les passants." },
      { title: "Je pose des protections discrètes", text: "Fils tendus ou pics de couleur proche de la façade, filet sur les balcons." },
      { title: "Je nettoie si vous le souhaitez", text: "Fientes et taches enlevées, zones désinfectées, si c'est prévu au devis." },
    ],
    after: (
      <>
        Les méthodes sont détaillées sur la page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Voici les secteurs de Bourbonne-les-Bains où j'interviens le plus.",
    items: [
      { icon: Bath, title: "Le quartier des thermes", text: "façades, entrées et balcons." },
      { icon: Landmark, title: "Autour de la Porte-Galon", text: "maisons anciennes et corniches." },
      { icon: Building, title: "Le secteur du casino", text: "bâtiments, rebords et toitures." },
      { icon: Waves, title: "Les abords de l'Apance", text: "maisons, dépendances et gouttières." },
      { icon: Trees, title: "Le long du ruisseau de Borne", text: "maisons et jardins." },
      { icon: MapPin, title: "Les hameaux", text: "granges, hangars et corps de ferme." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du dispositif, de la hauteur et de l'accès. Une façade d'hôtel ne se chiffre pas comme un balcon.",
      "Le devis est gratuit. Pour un établissement qui reçoit du public, on choisit ensemble un moment de pose qui dérange peu.",
    ],
    aside: { icon: Calendar, title: "Avant la saison ?", text: "Poser avant l'arrivée des curistes évite de gêner vos clients." },
  },
  local: [
    {
      kind: "compare",
      target: true,
      title: "Hôtel, résidence ou maison : que protéger en premier ?",
      intro: "Je commence par les endroits où les fientes gênent le plus. Aucune solution ne tue les pigeons.",
      heads: ["Le bâtiment", "Par quoi je commence"],
      rows: [
        { label: "Un hôtel ou un restaurant", left: "Les fientes tombent devant l'entrée et sur la terrasse.", right: "L'entrée, l'enseigne et les rebords au-dessus des clients." },
        { label: "Une résidence de curistes", left: "Plusieurs balcons sont salis.", right: "Les balcons les plus touchés, avec un devis pour l'ensemble." },
        { label: "Une maison du bourg", left: "Les pigeons se posent sur la corniche ou entrent au grenier.", right: "Les corniches, puis les accès au grenier une fois vide." },
        { label: "Une grange ou un hangar", left: "Ils dorment sur les poutres.", right: "Un filet sous la charpente." },
      ],
    },
    {
      kind: "text",
      title: "Accueil du public : pourquoi les fientes posent problème",
      paragraphs: [
        "Devant un hôtel ou un restaurant, les fientes salissent le sol, les tables et parfois les clients. Elles rendent aussi le trottoir glissant quand il pleut.",
        "Parmi les curistes, certains sont plus fragiles. Mieux vaut que les fientes ne s'accumulent pas près des entrées.",
      ],
      aside: { icon: SprayCan, title: "Nettoyage", text: "Sur demande, j'enlève les fientes et je désinfecte les zones de passage." },
    },
    {
      kind: "list",
      title: "Ce qui attire les pigeons dans une ville thermale",
      intro: "Quelques causes faciles à limiter.",
      items: [
        { title: "Le pain donné", text: "les promeneurs nourrissent souvent les oiseaux." },
        { title: "Les terrasses", text: "les miettes restent sous les tables." },
        { title: "Les poubelles ouvertes", text: "près des commerces et des hôtels." },
        { title: "Les bâtiments vides hors saison", text: "calmes, ils deviennent des dortoirs." },
      ],
    },
  ],
  call: {
    title: "Des pigeons à Bourbonne-les-Bains ?",
    text: "Hôtel, résidence ou maison : envoyez-moi une photo de la façade et je vous propose la protection la plus discrète.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Bourbonne-les-Bains ?", answer: "Il dépend de la surface, du dispositif, de la hauteur et de l'accès. Le devis est gratuit et vous le recevez avant toute pose." },
    { question: "Pouvez-vous intervenir avant la saison thermale ?", answer: "Oui, c'est même le meilleur moment. Appelez-moi assez tôt pour qu'on fixe une date." },
    { question: "Les protections se voient-elles ?", answer: "Je choisis des pics, des fils ou un filet de couleur proche de la façade : à quelques mètres, ils se remarquent peu." },
    { question: "Faut-il l'accord de la copropriété ?", answer: "Pour les parties communes et la façade, oui. Pour votre balcon, ça dépend du règlement de copropriété." },
    { question: "Les pics blessent-ils les pigeons ?", answer: "Non. Ils les empêchent de se poser, sans les blesser." },
    { question: "Intervenez-vous autour de Bourbonne-les-Bains ?", answer: "Oui : Serqueux, Coiffy-le-Haut, Coiffy-le-Bas, Montcharvot, Laneuvelle, Fresnes-sur-Apance, Damrémont, Melay, Voisey et les autres villages. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Je me déplace à Bourbonne-les-Bains et dans tout le sud-est de la Haute-Marne.",
    links: [
      { label: "Dépigeonnage Langres", to: "/depigeonnisation-langres" },
      { label: "Dépigeonnage Chalindrey", to: "/depigeonnisation-chalindrey" },
      { label: "Dépigeonnage Nogent", to: "/depigeonnisation-nogent" },
      { label: "Dépigeonnage Neufchâteau", to: "/depigeonnisation-neufchateau" },
    ],
    also: "Un autre nuisible à Bourbonne-les-Bains ?",
    note: (
      <>
        Des punaises de lit dans une chambre ? Voyez la page{" "}<Link to="/punaises-de-lit-bourbonne-les-bains" className={textLink}>punaises de lit à Bourbonne-les-Bains</Link>.
      </>
    ),
  },
};

const DepigeonnisationBourbonne = () => <RodentTownPage town={town} />;

export default DepigeonnisationBourbonne;
