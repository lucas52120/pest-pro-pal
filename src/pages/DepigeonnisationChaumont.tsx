import { Link } from "react-router-dom";
import { Briefcase, Building, Building2, FileText, Home, Landmark, SprayCan, Sun, Train, Utensils, Warehouse } from "lucide-react";
import heroImage from "@/assets/pigeon-hero.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "pigeons",
  city: "Chaumont",
  postalCode: "52000",
  region: "Haute-Marne",
  slug: "/depigeonnisation-chaumont",
  title: "Entreprise de dépigeonnage à Chaumont (52) | Devis gratuit",
  description:
    "Pigeons et fientes sur votre balcon ou votre toit à Chaumont ? Un fauconnier de métier s'en occupe, sans les tuer. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Balcons, toits, façades et bâtiments",
    text: "Des fientes sur le balcon, des pigeons sous le toit ? Je repère où ils se posent et par où ils entrent, puis je pose la bonne protection, sans les tuer.",
    highlight: "Fauconnier : des solutions qui ne tuent pas les oiseaux",
    signsLabel: "Ils se posent, ils entrent ou ils nichent ? Le bon dispositif",
    image: heroImage,
    imageAlt: "Pigeon posé devant une lucarne, sur un toit de tuiles",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["jc", "soucelier", "mathieu"],
  why: {
    title: "Pourquoi les pigeons s'installent-ils chez vous ?",
    intro: "Un pigeon cherche trois choses : un endroit pour se poser, un abri pour nicher et de quoi manger pas loin. Chaumont lui offre souvent les trois.",
    items: [
      { icon: Building, title: "Des rebords et des corniches", text: "façades anciennes, appuis de fenêtre et enseignes : de quoi se poser à l'abri." },
      { icon: Home, title: "Des toits ouverts", text: "tuiles soulevées, lucarnes et combles où ils entrent pour nicher." },
      { icon: Utensils, title: "De la nourriture", text: "pain donné, poubelles ouvertes, restes sur une terrasse." },
      { icon: Sun, title: "Des panneaux solaires", text: "un abri chaud et sec juste au-dessus du toit." },
    ],
  },
  how: {
    title: "Comment se débarrasser des pigeons efficacement ?",
    intro: "Les faire fuir ne suffit pas : ils reviennent dès que c'est calme. Il faut les empêcher de se poser et d'entrer, sans leur faire de mal.",
    steps: [
      { title: "Je repère leurs habitudes", text: "Où ils se posent, par où ils entrent, s'il y a des nids ou des œufs : je regarde de loin avant de toucher à quoi que ce soit." },
      { title: "Je pose la bonne protection", text: "Pics sur les rebords, filet pour fermer un volume, fils tendus sur les appuis : selon ce que font les pigeons." },
      { title: "Je nettoie et je contrôle", text: "Si c'est prévu au devis, j'enlève les fientes et je désinfecte. Puis je vérifie que plus rien ne passe." },
    ],
    after: (
      <>
        Un nid, des œufs ou des jeunes ? Dites-le dès votre appel : on vérifie l'espèce et les règles avant de fermer un accès. Tout est expliqué sur la page{" "}<Link to="/depigeonnage" className={textLink}>dépigeonnage en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Du centre ancien aux zones d'activités, voici où je pose le plus de protections à Chaumont.",
    items: [
      { icon: Landmark, title: "Le centre historique", text: "corniches près de la basilique et du donjon, façades anciennes et enseignes." },
      { icon: Building2, title: "Le Cavalier et La Rochotte", text: "balcons d'immeubles, loggias et gouttières." },
      { icon: Home, title: "Brottes", text: "toits de pavillons, cheminées et panneaux solaires." },
      { icon: Briefcase, title: "Le quartier Foch", text: "bâtiments administratifs, bureaux et rebords de fenêtres." },
      { icon: Train, title: "Le secteur de la gare", text: "toits, auvents et bâtiments autour des voies." },
      { icon: Warehouse, title: "La Vendue", text: "hangars, entrepôts et charpentes où les pigeons entrent." },
    ],
  },
  price: {
    paragraphs: [
      "Il n'y a pas de tarif unique : protéger un balcon et protéger un hangar n'ont rien à voir. Le prix dépend de la surface, du dispositif, de la hauteur et de l'accès.",
      "Le nettoyage des fientes est chiffré à part, seulement si vous le demandez. Vous savez tout avant de vous engager.",
    ],
    aside: { icon: FileText, title: "Un devis détaillé", text: "Il dit ce qui sera posé, où, et aussi ce qui ne sera pas couvert." },
  },
  local: [
    {
      kind: "compare",
      target: true,
      title: "Ils se posent, ils entrent ou ils nichent ? Le bon dispositif",
      intro: "La protection dépend de ce que font les pigeons chez vous. Aucune de ces solutions ne les tue.",
      heads: ["Ce que font les pigeons", "Ce que je pose"],
      rows: [
        { label: "Ils se posent sur un rebord", left: "Une corniche, un appui, une enseigne, une gouttière.", right: "Des pics inox ou des fils tendus, qui les empêchent de se poser." },
        { label: "Ils entrent dans un volume", left: "Un balcon, une cour, des combles, une charpente.", right: "Un filet qui ferme l'accès, après avoir vérifié qu'aucun oiseau n'est dedans." },
        { label: "Ils nichent sous les panneaux", left: "Des brindilles et des fientes sous les panneaux solaires.", right: "Un grillage adapté sur le pourtour des panneaux." },
        { label: "Ils occupent une grande toiture", left: "Un toit d'immeuble ou de bâtiment d'activité.", right: "Selon la configuration, un système électrique ou une répulsion laser." },
      ],
    },
    {
      kind: "text",
      title: "Fientes : pourquoi il ne faut pas balayer à sec",
      paragraphs: [
        "Les fientes séchées se transforment en poussière quand on les balaie. Respirée, cette poussière peut transmettre des maladies, comme l'ornithose. Humidifiez toujours avant de nettoyer, avec gants et masque.",
        "Les fientes sont aussi acides : elles attaquent la pierre et le zinc, et bouchent les gouttières. L'eau finit alors dans les murs.",
      ],
      aside: { icon: SprayCan, title: "Nettoyage et désinfection", text: "Sur demande, je m'en charge : enlèvement des fientes et désinfection des zones souillées, prévus au devis." },
    },
    {
      kind: "list",
      title: "Copropriétés : qui décide de la protection ?",
      intro: "Dans un immeuble, tout le monde n'a pas la même marge de manœuvre.",
      items: [
        { title: "Les parties communes", text: "toit, corniches, cour : c'est le syndic, avec l'accord de la copropriété." },
        { title: "Votre balcon", text: "il est à vous, mais un filet visible en façade peut demander l'accord de la copropriété." },
        { title: "Si vous êtes locataire", text: "prévenez votre propriétaire avant toute pose." },
        { title: "Plusieurs balcons touchés", text: "mieux vaut un devis commun : les pigeons se déplacent d'un balcon à l'autre." },
      ],
      aside: { icon: Building2, title: "Un syndic ?", text: (
        <>
          Voyez aussi la page{" "}<Link to="/deratisation-coproprietes" className={textLink}>copropriétés et syndics</Link>.
        </>
      ) },
    },
  ],
  call: {
    title: "Des pigeons à Chaumont ?",
    text: "Envoyez-moi une photo prise de loin et dites-moi où ils se posent : on voit ensemble quelle protection convient.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'un dépigeonnage à Chaumont ?", answer: "Il dépend de la surface, du dispositif, de la hauteur et de l'accès. Après le diagnostic, vous recevez un devis gratuit avec le prix exact. Le nettoyage est chiffré à part si vous le demandez." },
    { question: "Les pigeons vont-ils revenir ?", answer: "Si tous les endroits où ils se posent et entrent sont protégés, ils vont ailleurs. Si une partie reste libre, ils se décalent de quelques mètres : c'est pour ça que le diagnostic compte." },
    { question: "Pouvez-vous enlever un nid ?", answer: "Pas avant d'avoir vérifié l'espèce et la présence d'œufs ou de jeunes. Dites-le dès votre appel : on regarde les règles avant d'intervenir." },
    { question: "Les pics blessent-ils les oiseaux ?", answer: "Non. Ils les empêchent de se poser sur le rebord, sans les blesser. Aucune des solutions que je pose ne tue les pigeons." },
    { question: "Le nettoyage des fientes est-il compris ?", answer: "Seulement s'il est prévu au devis. Je vous le propose si les fientes sont nombreuses ou mal placées." },
    { question: "Intervenez-vous autour de Chaumont ?", answer: "Oui : Chamarandes-Choignes, Brethenay, Condes, Riaucourt, Treix, Jonchery, Euffigneix, Verbiesles, Luzy-sur-Marne, Semoutiers-Montsaon et les autres communes. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Basé aux portes de Chaumont, je protège les bâtiments partout en Haute-Marne.",
    links: [
      { label: "Dépigeonnage Langres", to: "/depigeonnisation-langres" },
      { label: "Dépigeonnage Saint-Dizier", to: "/depigeonnisation-saint-dizier" },
      { label: "Dépigeonnage Nogent", to: "/depigeonnisation-nogent" },
      { label: "Dépigeonnage Joinville", to: "/depigeonnisation-joinville" },
    ],
    also: "Un autre nuisible à Chaumont ?",
    note: (
      <>
        Des guêpes sous le toit plutôt que des pigeons ? Voyez la page{" "}<Link to="/guepes-frelons-chaumont" className={textLink}>nid de guêpes à Chaumont</Link>.
      </>
    ),
  },
};

const DepigeonnisationChaumont = () => <RodentTownPage town={town} />;

export default DepigeonnisationChaumont;
