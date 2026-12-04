import { Link } from "react-router-dom";
import { BedDouble, BrickWall, Building2, Camera, Castle, Church, ClipboardCheck, Droplets, FileText, Home, Layers, Luggage, Search, Store, Wind } from "lucide-react";
import heroImage from "@/assets/mouche-hero.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "insects",
  city: "Langres",
  postalCode: "52200",
  region: "Haute-Marne",
  slug: "/desinsectisation-langres",
  title: "Entreprise de désinsectisation à Langres (52) | Devis gratuit",
  description:
    "Blattes de cave, punaises, fourmis ou mites à Langres ? Je traite tous les insectes, des maisons anciennes aux commerces. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Maisons anciennes, caves, commerces et hôtels",
    text: "Des blattes qui remontent de la cave, des punaises des champs derrière les volets, des mites dans la farine ? Dans les vieilles maisons de Langres, je cherche par où passent les insectes avant de traiter.",
    highlight: "Titulaire du Certibiocide, de la cave aux combles",
    signsLabel: "Quel insecte avez-vous ? Les signes à repérer",
    image: heroImage,
    imageAlt: "Mouche domestique en gros plan, posée sur une surface grise",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["mathieu", "duverne", "fontanive"],
  why: {
    title: "Pourquoi les insectes aiment-ils les maisons de Langres ?",
    intro: "Les maisons de la vieille ville ont du caractère, et beaucoup de recoins. C'est souvent là que les insectes s'installent.",
    items: [
      { icon: Droplets, title: "Des caves fraîches et humides", text: "la blatte orientale et les poissons d'argent y trouvent l'humidité qu'ils cherchent." },
      { icon: BrickWall, title: "Des murs épais pleins de vides", text: "joints creusés, doublages, anciens conduits : autant de passages cachés." },
      { icon: Wind, title: "Le froid du plateau", text: "dès l'automne, les punaises des champs et les mouches cherchent un abri chaud dans les combles." },
      { icon: Luggage, title: "Des visiteurs", text: "hôtels, gîtes et chambres d'hôtes accueillent des valises : les punaises de lit voyagent avec." },
    ],
  },
  how: {
    title: "Comment traiter les insectes dans une maison ancienne de Langres ?",
    intro: "Dans une vieille maison, l'insecte qu'on voit dans la cuisine vient souvent de la cave ou d'un mur. Il faut remonter son chemin.",
    steps: [
      { title: "Je reconnais l'espèce", text: "Blatte de cave ou blatte de cuisine, mite alimentaire ou mite des vêtements : le bon produit dépend de la bonne espèce." },
      { title: "Je suis les murs et les tuyaux", text: "De la cave aux combles, je cherche les passages : joints, gaines, anciens conduits, tour des fenêtres." },
      { title: "Je traite là où ils passent", text: "Le produit va dans les fissures et les passages, pas au milieu de la pièce. Je reviens si des œufs peuvent éclore." },
    ],
    after: (
      <>
        Des blattes ou des punaises de lit ? Leur traitement est détaillé sur les pages{" "}<Link to="/cafards-blattes-langres" className={textLink}>cafards à Langres</Link> et{" "}<Link to="/punaises-de-lit-langres" className={textLink}>punaises de lit à Langres</Link>.
      </>
    ),
  },
  where: {
    intro: "Dans les remparts comme dans les faubourgs, voici où je traite le plus souvent les insectes à Langres.",
    items: [
      { icon: Church, title: "Autour de la cathédrale Saint-Mammès", text: "caves voûtées et cuisines en sous-sol : blattes orientales et poissons d'argent." },
      { icon: Castle, title: "Le long des remparts", text: "maisons adossées aux murs : punaises des champs et mouches dans les combles à l'automne." },
      { icon: BedDouble, title: "Hôtels, gîtes et chambres d'hôtes", text: "chambres et literie, à surveiller de près pour les punaises de lit." },
      { icon: Building2, title: "La Citadelle", text: "immeubles et appartements : cafards et punaises de lit qui passent par les gaines." },
      { icon: Home, title: "Les Franchises et Saint-Gilles", text: "pavillons et maisons de faubourg : fourmis, puces et insectes venus du jardin." },
      { icon: Store, title: "Les commerces du centre", text: "restaurants, boulangeries, épiceries fines : mouches et insectes de la farine." },
    ],
  },
  price: {
    paragraphs: [
      "Dans une maison ancienne, le travail dépend du nombre de niveaux à traiter, de la cave aux combles, et de l'accès aux passages.",
      "Vous recevez un devis gratuit et écrit, avec le produit prévu et le nombre de passages, avant de vous engager.",
    ],
    aside: { icon: Layers, title: "De la cave aux combles", text: "Le devis précise quels niveaux sont traités, pour éviter les surprises." },
  },
  local: [
    {
      kind: "list",
      target: true,
      title: "Quel insecte avez-vous dans votre maison de Langres ?",
      intro: "Quelques indices suffisent souvent à savoir à qui on a affaire.",
      items: [
        { title: "De grosses blattes noires qui remontent la nuit", text: "la blatte orientale, qui vit dans les caves et les évacuations." },
        { title: "Des insectes argentés dans la salle de bain", text: "des poissons d'argent, signe d'humidité." },
        { title: "Des insectes plats qui sentent fort à l'automne", text: "des punaises des champs, venues hiverner dans les combles." },
        { title: "Des trous dans les lainages ou les tapis", text: "des mites des vêtements." },
        { title: "Des piqûres en ligne au réveil", text: "plutôt des punaises de lit, chez vous comme après un séjour." },
      ],
      aside: { icon: Camera, title: "Gardez-en un", text: "Dans un bocal fermé ou en photo de près : je l'identifie avant de choisir le traitement." },
    },
    {
      kind: "cards",
      title: "Hôtels, gîtes et chambres d'hôtes de Langres",
      intro: "Avec les visiteurs de la vieille ville, les hébergements sont les premiers exposés aux punaises de lit.",
      items: [
        { icon: Search, title: "Inspecter vite", text: "au moindre signalement d'un client, j'inspecte la chambre et les chambres voisines." },
        { icon: BedDouble, title: "Traiter chambre par chambre", text: "quand c'est possible, pour garder le reste de l'établissement ouvert." },
        { icon: ClipboardCheck, title: "Contrôler avant de relouer", text: "un passage de contrôle avant de remettre la chambre en location." },
        { icon: FileText, title: "Garder une trace", text: "un compte rendu écrit de chaque intervention." },
      ],
    },
    {
      kind: "dos",
      title: "Punaises des champs à Langres : les bons gestes",
      intro: "Sur le plateau, elles cherchent un abri dès les premiers froids.",
      yes: [
        { text: "Vérifiez les joints des fenêtres et le tour des coffres de volets roulants dès septembre." },
        { text: "Aspirez les punaises et videz le sac dehors." },
        { text: "Bouchez les passages vers les combles avant leur arrivée." },
      ],
      no: [
        { text: "Les écraser : l'odeur reste longtemps." },
        { text: "Vider une bombe insecticide dans les combles." },
        { text: "Attendre le printemps : elles ressortent alors toutes en même temps." },
      ],
    },
  ],
  call: {
    title: "Des insectes dans votre maison de Langres ?",
    text: "Décrivez-moi ce que vous voyez et à quel étage : on regarde ensemble par où ils arrivent.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Quel est le prix d'une désinsectisation à Langres ?", answer: "Il dépend de l'insecte, du nombre de niveaux à traiter et du nombre de passages. Le devis est gratuit et écrit, et il précise ce qui est compris." },
    { question: "Ma cave voûtée attire-t-elle les insectes ?", answer: "Oui, l'humidité et la fraîcheur attirent la blatte orientale et les poissons d'argent. Aérer, réparer les fuites et boucher les passages vers les étages limite leur arrivée dans la maison." },
    { question: "Les punaises des champs reviennent chaque automne : que faire ?", answer: "Elles cherchent le même abri chaque année. Le plus efficace est de fermer les passages avant leur arrivée, à la fin de l'été, et de traiter les points d'entrée. Une fois dedans, aspirez-les plutôt que de les écraser." },
    { question: "Je tiens un gîte ou un hôtel : que faire si un client parle de piqûres ?", answer: "Ne relouez pas la chambre avant inspection. Appelez-moi : je vérifie la chambre et celles d'à côté, puis on décide ensemble du traitement." },
    { question: "Travaillez-vous dans les bâtiments anciens du centre ?", answer: "Oui. Je choisis les produits et les points de pose en fonction des murs en pierre et des boiseries anciennes, en visant les fissures et les passages." },
    { question: "Intervenez-vous autour de Langres ?", answer: "Oui : Saints-Geosmes, Chalindrey, Rolampont, Hûmes-Jorquenay, Peigney, Champigny-lès-Langres, Perrancey-les-Vieux-Moulins, Val-de-Meuse, Fayl-Billot et les villages du plateau. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Basé près de Chaumont, je viens à Langres et sur tout le plateau.",
    links: [
      { label: "Désinsectisation Chaumont", to: "/desinsectisation-chaumont" },
      { label: "Désinsectisation Saint-Dizier", to: "/desinsectisation-saint-dizier" },
      { label: "Désinsectisation Haute-Marne", to: "/desinsectisation" },
    ],
    also: "Un autre nuisible à Langres ?",
    note: (
      <>
        Des guêpes dans un mur plutôt que des insectes rampants ? Voyez la page{" "}<Link to="/guepes-frelons-langres" className={textLink}>nid de guêpes à Langres</Link>.
      </>
    ),
  },
};

const DesinsectisationLangres = () => <RodentTownPage town={town} />;

export default DesinsectisationLangres;
