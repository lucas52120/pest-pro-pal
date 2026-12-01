import { Link } from "react-router-dom";
import { Building2, Castle, Droplets, FileText, Footprints, Home, Hotel, Leaf, Mountain, Route, Shovel, Trees, Waves, Worm } from "lucide-react";
import heroImage from "@/assets/taupe-sortie.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Langres",
  postalCode: "52200",
  region: "Haute-Marne",
  slug: "/taupes-langres",
  title: "Taupier à Langres (52) : piégeage de taupes | Devis gratuit",
  description:
    "Marre des taupes dans votre jardin à Langres ? Piégeage par un piégeur agréé, sans produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Jardins du plateau et des pentes",
    text: "Des taupinières dans la pelouse ou le long des allées ? Je trouve la galerie qui sert encore et j'y pose mes pièges, sans produit.",
    highlight: "Pièges mécaniques, aucun produit chimique",
    signsLabel: "Galerie active ou ancienne ? Les signes qui ne trompent pas",
    image: heroImage,
    imageAlt: "Taupe sortant de terre, ses grandes pattes avant bien visibles",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["soucelier", "fontanive", "muller"],
  why: {
    title: "Pourquoi les taupes aiment-elles les jardins langrois ?",
    intro: "Autour de Langres, beaucoup de jardins touchent des prés et des talus. Pour une taupe, c'est une porte d'entrée toute trouvée.",
    items: [
      { icon: Worm, title: "Une terre de prairie", text: "profonde et pleine de vers, surtout en bas des pentes." },
      { icon: Trees, title: "Des talus et des haies", text: "qui relient les jardins entre eux et servent de couloirs." },
      { icon: Droplets, title: "Des fonds humides", text: "au bord du lac de la Liez et dans les creux, où la terre reste souple." },
      { icon: Home, title: "Des jardins peu fréquentés", text: "maisons secondaires et gîtes vides une partie de l'année." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Langres ?",
    intro: "Une taupe n'utilise qu'une partie de ses galeries. Tout l'enjeu est de trouver celle qu'elle emprunte chaque jour, et d'y poser le piège.",
    steps: [
      { title: "Je lis le terrain", text: "Terre fraîche, bourrelets sous l'herbe, alignement des monticules : je repère le passage principal." },
      { title: "Je pose le piège au bon endroit", text: "Un piège mécanique dans la galerie, sans odeur, et une marque pour que personne ne marche dessus." },
      { title: "Je reviens contrôler", text: "Je relève, je déplace si besoin, puis je reprends tout le matériel quand plus rien ne bouge." },
    ],
    after: (
      <>
        Des questions sur le comportement des taupes ? Tout est expliqué sur la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Ville haute, faubourgs ou villages autour : voici où je piège le plus dans le Pays de Langres.",
    items: [
      { icon: Castle, title: "La vieille ville", text: "petits jardins clos derrière les maisons, où chaque taupinière se voit." },
      { icon: Home, title: "Sous-Murs, Brevoines, Saint-Gilles", text: "pavillons et potagers en pente, au pied des remparts." },
      { icon: Building2, title: "Les Franchises et Les Fourches", text: "pelouses et espaces verts entre les immeubles." },
      { icon: Waves, title: "Corlée et le lac de la Liez", text: "jardins humides et terrains de loisirs au bord de l'eau." },
      { icon: Trees, title: "Les villages du Pays de Langres", text: "vergers, prés et grands terrains en bord de village." },
      { icon: Hotel, title: "Gîtes et chambres d'hôtes", text: "pelouses que les clients voient en premier en arrivant." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du nombre de galeries actives et des contrôles à prévoir. Une pelouse de ville ne se traite pas comme un verger en pente.",
      "Je vois d'abord le terrain, puis vous avez le prix et le nombre de passages par écrit, avant le premier piège.",
    ],
    aside: { icon: FileText, title: "Un devis clair", text: "Gratuit, et précis sur ce qu'il comprend. Le déplacement est annoncé dès l'appel." },
  },
  local: [
    {
      kind: "cards",
      target: true,
      title: "Galerie active ou ancienne : les signes qui ne trompent pas",
      intro: "Piéger une galerie abandonnée ne sert à rien. Voici ce que je regarde en arrivant.",
      items: [
        { icon: Shovel, title: "La terre fraîche", text: "humide et meuble le matin : le monticule date de la nuit." },
        { icon: Footprints, title: "Le sol qui s'enfonce", text: "sous le pied, en ligne : la galerie passe juste en dessous." },
        { icon: Leaf, title: "L'herbe qui jaunit", text: "en bande étroite : les racines ne touchent plus la terre." },
        { icon: Route, title: "Un alignement", text: "plusieurs monticules dans le même axe, vers une haie ou une allée." },
      ],
    },
    {
      kind: "text",
      title: "Jardins en pente : piéger sur un terrain en escalier",
      paragraphs: [
        "Sur les coteaux autour de Langres, la taupe suit souvent le bas des murets et les bords de terrasse, là où la terre est plus profonde.",
        "Je cherche les galeries au pied de chaque niveau plutôt qu'au milieu de la pelouse. Signalez-moi les murets fragiles et les escaliers de jardin : je les évite.",
      ],
      aside: { icon: Mountain, title: "Un terrain difficile d'accès ?", text: "Dites-le-moi au téléphone : je prévois le matériel et le temps qu'il faut." },
    },
    {
      kind: "list",
      title: "Gîtes et chambres d'hôtes : une pelouse nette pour la saison",
      intro: "Vos clients voient le jardin avant la chambre. Mieux vaut traiter avant les premières réservations.",
      items: [
        { title: "Au printemps", text: "les taupinières se multiplient : c'est le moment de faire le point." },
        { title: "Entre deux séjours", text: "je pose les pièges quand le jardin est vide." },
        { title: "Pendant le séjour", text: "les zones piégées sont signalées et à l'écart des passages." },
        { title: "Après", text: "je retire tout le matériel avant l'arrivée des clients suivants." },
      ],
    },
  ],
  call: {
    title: "Des taupes à Langres ?",
    text: "Dites-moi la taille du terrain et s'il est en pente : je vous propose une date.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Combien coûte un taupier à Langres ?", answer: "C'est sur devis gratuit : le prix dépend de la surface, des galeries actives et du nombre de contrôles. Vous le connaissez avant le premier piège." },
    { question: "Pourquoi les taupinières reviennent-elles toujours au même endroit ?", answer: "Parce que la galerie principale passe là. Tant que la taupe l'utilise, elle remonte la terre aux mêmes points : c'est justement là qu'on piège." },
    { question: "Peut-on piéger dans un jardin en pente ?", answer: "Oui. Les galeries suivent souvent le bas des murets et des talus : c'est là que je pose les pièges, sans abîmer les terrasses." },
    { question: "Les pièges sont-ils dangereux pour mon chien ?", answer: "Ce sont des pièges mécaniques posés dans la galerie et signalés. Gardez simplement votre chien loin des zones marquées pendant le piégeage." },
    { question: "Intervenez-vous autour de Langres ?", answer: "Oui : Saints-Geosmes, Humes-Jorquenay, Champigny-lès-Langres, Peigney, Saint-Ciergues, Perrancey-les-Vieux-Moulins et tout le Pays de Langres. Appelez le 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Du plateau de Langres au Bassigny, je piège dans tout le sud de la Haute-Marne.",
    links: [
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
      { label: "Taupier Chalindrey", to: "/taupes-chalindrey" },
      { label: "Taupier Nogent", to: "/taupes-nogent" },
      { label: "Taupier Bourbonne-les-Bains", to: "/taupes-bourbonne-les-bains" },
    ],
    also: "Aussi à Langres :",
    note: (
      <>
        Des racines de fruitiers rongées ? C'est plutôt un campagnol : voyez la{" "}<Link to="/deratisation-langres" className={textLink}>dératisation à Langres</Link>.
      </>
    ),
  },
};

const TaupesLangres = () => <RodentTownPage town={town} />;

export default TaupesLangres;
