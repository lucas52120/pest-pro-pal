import { Link } from "react-router-dom";
import { Briefcase, Building2, Camera, Droplets, FileText, Home, Landmark, Leaf, Package, Store, Warehouse } from "lucide-react";
import heroImage from "@/assets/blatte-hero.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "insects",
  city: "Chaumont",
  postalCode: "52000",
  region: "Haute-Marne",
  slug: "/desinsectisation-chaumont",
  title: "Entreprise de désinsectisation à Chaumont (52) | Devis gratuit",
  description:
    "Cafards, punaises, fourmis ou puces à Chaumont ? Désinsectiseur installé à quelques minutes, je traite tous les insectes. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Appartements, maisons, commerces et bureaux",
    text: "Des insectes dans votre appartement du Cavalier, votre maison de Brottes ou votre commerce du centre ? Installé à quelques minutes de Chaumont, j'identifie l'insecte, je trouve d'où il vient et je le traite à la source.",
    highlight: "Désinsectiseur installé à quelques minutes, titulaire du Certibiocide",
    signsLabel: "Pas sûr de l'insecte ? Les signes qui aident",
    image: heroImage,
    imageAlt: "Jeune blatte vue de profil sur une surface claire",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["hanuszekChaumont", "duverne", "soucelier"],
  why: {
    title: "Pourquoi les insectes s'installent-ils chez vous à Chaumont ?",
    intro: "Un insecte reste là où il trouve un abri, de l'eau ou de quoi manger. À Chaumont, ces trois choses se trouvent souvent au même endroit.",
    items: [
      { icon: Building2, title: "Des immeubles reliés", text: "gaines, colonnes d'eau et vide-ordures relient les logements : cafards et punaises de lit passent d'un étage à l'autre." },
      { icon: Package, title: "Des arrivées discrètes", text: "cartons de déménagement, meubles d'occasion, valises : beaucoup d'insectes voyagent cachés." },
      { icon: Droplets, title: "Des caves et des sous-sols", text: "dans le centre ancien, l'humidité des caves attire les blattes orientales et les poissons d'argent." },
      { icon: Leaf, title: "La campagne toute proche", text: "à l'automne, les punaises des champs quittent les cultures et les bois pour les volets et les combles." },
    ],
  },
  how: {
    title: "Comment se débarrasser des insectes à Chaumont ?",
    intro: "Chaque insecte a sa méthode. Ce qui ne change pas, c'est l'ordre : identifier, trouver la source, puis traiter.",
    steps: [
      { title: "J'identifie l'insecte", text: "Une mite alimentaire, un tribolium ou un charançon se ressemblent de loin, mais ne se traitent pas pareil. Je regarde de près avant de choisir." },
      { title: "Je remonte jusqu'à la source", text: "Colonie sous une dalle, paquet de farine, tapis plein de puces, gaine d'immeuble : tant que la source reste, ils reviennent." },
      { title: "Je traite et je reviens", text: "Gel ou appât dans les fissures, pulvérisation localisée si besoin, puis un contrôle quand les œufs ont pu éclore." },
    ],
    after: (
      <>
        Des cafards ou des punaises de lit ? Leur traitement a sa propre page :{" "}<Link to="/cafards-blattes-chaumont" className={textLink}>cafards à Chaumont</Link> et{" "}<Link to="/punaises-de-lit-chaumont" className={textLink}>punaises de lit à Chaumont</Link>.
      </>
    ),
  },
  where: {
    intro: "Du centre ancien aux zones d'activités, voici où j'interviens le plus souvent contre les insectes à Chaumont.",
    items: [
      { icon: Landmark, title: "Le centre historique", text: "caves voûtées et immeubles anciens près de la basilique : blattes orientales, poissons d'argent, mites." },
      { icon: Building2, title: "Le Cavalier et La Rochotte", text: "appartements reliés par les gaines : cafards et punaises de lit passent d'un logement à l'autre." },
      { icon: Home, title: "Brottes", text: "pavillons avec jardin : fourmis sous la terrasse, punaises des champs derrière les volets à l'automne." },
      { icon: Briefcase, title: "Le quartier Foch", text: "bureaux et salles de pause : fourmis autour de la machine à café, mouches près des poubelles." },
      { icon: Store, title: "Les commerces du centre", text: "restaurants, boulangeries, épiceries : mouches, blattes et insectes de la farine." },
      { icon: Warehouse, title: "La Vendue et la Dame Huguenotte", text: "entrepôts et quais de livraison : insectes des denrées arrivés avec les palettes." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de l'insecte, de la surface et du nombre de passages. Une colonie de fourmis dans une cuisine ne demande pas le même travail qu'un immeuble envahi par les blattes.",
      "Le devis est gratuit et écrit : vous savez tout avant de vous engager. Pour un nid de guêpes, le prix est connu d'avance, à partir de 80 €.",
    ],
    aside: { icon: FileText, title: "Un devis écrit", text: "L'insecte traité, le produit, le nombre de passages et les précautions à prendre : tout y est." },
  },
  local: [
    {
      kind: "list",
      target: true,
      title: "Quel insecte avez-vous chez vous ?",
      intro: "Ce que vous remarquez en premier oriente déjà le traitement.",
      items: [
        { title: "Des piqûres aux chevilles", text: "souvent des puces, surtout après le départ d'un chien ou d'un chat." },
        { title: "Des piqûres alignées au réveil", text: "plutôt des punaises de lit." },
        { title: "Des petites bêtes dans la farine ou les céréales", text: "tribolium, charançons ou mites alimentaires." },
        { title: "Une file de fourmis sur le plan de travail", text: "le nid est souvent dehors, sous une dalle ou dans un mur." },
        { title: "Des insectes bruns qui fuient la lumière", text: "des blattes, presque toujours près de la cuisine ou de la salle de bain." },
      ],
      aside: { icon: Camera, title: "Envoyez-moi une photo", text: "Prise de près, avec une pièce de monnaie à côté pour la taille : elle m'aide à identifier l'insecte avant de venir." },
    },
    {
      kind: "compare",
      title: "Appartement ou maison : ce qui change à Chaumont",
      intro: "On ne traite pas un appartement du Cavalier comme une maison de Brottes.",
      heads: ["Dans un appartement", "Dans une maison"],
      rows: [
        { label: "D'où ils viennent", left: "Souvent d'un logement voisin, par les gaines et les colonnes d'eau.", right: "Plutôt de dehors : jardin, cave, vide sanitaire, combles." },
        { label: "Les plus fréquents", left: "Cafards, punaises de lit, mites alimentaires.", right: "Fourmis, punaises des champs, poissons d'argent, puces." },
        { label: "Qui prévenir", left: "Le bailleur ou le syndic, pour traiter les voisins en même temps.", right: "Personne d'autre, sauf si le problème vient d'une maison mitoyenne." },
        { label: "Ce que je traite", left: "Le logement et, si besoin, les parties communes.", right: "La maison et ses abords, là où les insectes entrent." },
      ],
    },
    {
      kind: "text",
      title: "Commerces et bureaux du centre de Chaumont",
      paragraphs: [
        "Dans un restaurant, une boulangerie ou une épicerie, les mouches, les blattes et les insectes de la farine posent problème lors d'un contrôle sanitaire. Je passe à des horaires qui ne gênent pas votre activité et je laisse un compte rendu écrit, utile pour votre plan de maîtrise sanitaire.",
        "Dans les bureaux, ce sont surtout les fourmis attirées par les coins repas. Un appât bien placé est souvent la solution, sans fermer les locaux.",
      ],
      aside: { icon: Store, title: "Un suivi régulier ?", text: (
        <>
          Voyez la page{" "}<Link to="/deratisation-restaurants" className={textLink}>restaurants et boulangeries</Link> : rongeurs et insectes peuvent être suivis ensemble.
        </>
      ) },
    },
  ],
  call: {
    title: "Des insectes chez vous à Chaumont ?",
    text: "Dites-moi ce que vous voyez et où : je vous explique ce qu'il faut faire et quand je peux passer.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'une désinsectisation à Chaumont ?", answer: "Il dépend de l'insecte, de la surface et du nombre de passages. Vous recevez un devis gratuit et écrit avant toute intervention. Pour un nid de guêpes, le prix est connu d'avance : à partir de 80 €, et 110 € pour un frelon asiatique." },
    { question: "Quels insectes traitez-vous à Chaumont ?", answer: "Tous : cafards et blattes, punaises de lit, fourmis, puces, mouches, tribolium et autres insectes des farines, mites, poissons d'argent et punaises des champs, ainsi que les nids de guêpes et de frelons." },
    { question: "J'habite au Cavalier ou à La Rochotte : faut-il prévenir le bailleur ?", answer: "Oui, surtout pour des cafards ou des punaises de lit. Ils passent par les gaines d'un logement à l'autre : si un seul appartement est traité, ils reviennent de chez le voisin. Prévenez votre bailleur par écrit." },
    { question: "Faut-il sortir de chez soi pendant le traitement ?", answer: "Avec un gel ou un appât, en général non. Pour une pulvérisation ou une nébulisation, je vous dis à l'avance combien de temps la pièce doit rester vide." },
    { question: "Pouvez-vous intervenir dans un commerce du centre-ville ?", answer: "Oui : restaurants, boulangeries, épiceries et bureaux. Je m'organise pour ne pas gêner votre activité et je laisse un compte rendu écrit." },
    { question: "Intervenez-vous autour de Chaumont ?", answer: "Oui : Chamarandes-Choignes, Brethenay, Condes, Riaucourt, Treix, Jonchery, Euffigneix, Verbiesles, Luzy-sur-Marne, Semoutiers-Montsaon et les autres communes. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Installé à Semoutiers-Montsaon, aux portes de Chaumont, je traite les insectes dans toute la Haute-Marne.",
    links: [
      { label: "Désinsectisation Langres", to: "/desinsectisation-langres" },
      { label: "Désinsectisation Saint-Dizier", to: "/desinsectisation-saint-dizier" },
      { label: "Désinsectisation Haute-Marne", to: "/desinsectisation" },
    ],
    also: "Un autre nuisible à Chaumont ?",
    note: (
      <>
        Des rats ou des souris plutôt que des insectes ? Voyez la page{" "}<Link to="/deratisation-chaumont" className={textLink}>dératisation à Chaumont</Link>.
      </>
    ),
  },
};

const DesinsectisationChaumont = () => <RodentTownPage town={town} />;

export default DesinsectisationChaumont;
