import { Link } from "react-router-dom";
import { Castle, Droplets, FileText, Home, Landmark, Mountain, Sprout, Trees, Waves } from "lucide-react";
import heroImage from "@/assets/taupe-hero.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Joinville",
  postalCode: "52300",
  region: "Haute-Marne",
  slug: "/taupes-joinville",
  title: "Taupier à Joinville (52) : piégeage de taupes",
  description:
    "Des taupes dans votre jardin à Joinville ? Laissez faire un piégeur agréé : pièges mécaniques, aucun produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Vallée de la Marne et villages",
    text: "Des monticules dans la pelouse, des fruitiers qui penchent ? Je vérifie d'abord quel animal est en cause, puis je piège la taupe, sans produit.",
    highlight: "Le bon diagnostic avant le premier piège",
    signsLabel: "Taupe ou rat taupier ? Les différences",
    image: heroImage,
    imageAlt: "Taupe en gros plan, pelage noir et grandes pattes roses",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["muller", "yerli", "fontanive"],
  why: {
    title: "Pourquoi les taupes adorent-elles la vallée de Joinville ?",
    intro: "Les crues ont laissé au fond de la vallée une terre fine et profonde. Les taupes y creusent sans effort, des bords de Marne jusqu'aux jardins de la ville.",
    items: [
      { icon: Waves, title: "Des terres de vallée", text: "fines, profondes et humides : le sol idéal pour une taupe." },
      { icon: Trees, title: "Des parcs et des vergers", text: "de grands espaces verts où une galerie peut s'étendre." },
      { icon: Home, title: "Des jardins en enfilade", text: "derrière les maisons de la vieille ville, reliés entre eux." },
      { icon: Sprout, title: "Des prés en bordure", text: "vers Vecqueville et Thonnance, d'où arrivent les taupes." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Joinville ?",
    intro: "Avant de piéger, je vérifie que c'est bien une taupe. Dans les vergers de la vallée, le rat taupier fait des dégâts qui se ressemblent, mais qui ne se traitent pas pareil.",
    steps: [
      { title: "Je vérifie l'animal", text: "Forme des monticules, trous ouverts ou non, racines rongées : je confirme qu'il s'agit d'une taupe." },
      { title: "Je piège dans la galerie active", text: "Des pièges mécaniques posés aux passages, sans aucun produit dans le sol." },
      { title: "Je contrôle jusqu'au bout", text: "Je relève les pièges à chaque passage, puis je reprends tout le matériel." },
    ],
    after: (
      <>
        Le cycle de vie des taupes et les erreurs à éviter sont détaillés sur la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "De la vieille ville aux villages de la vallée, voici où je piège le plus.",
    items: [
      { icon: Landmark, title: "La vieille ville", text: "jardins clos derrière les maisons, souvent en terrasse." },
      { icon: Waves, title: "Les quais de la Marne", text: "terrains humides et pelouses au bord de l'eau." },
      { icon: Castle, title: "Vers le château du Grand Jardin", text: "grandes pelouses et parcs arborés du quartier." },
      { icon: Mountain, title: "Au pied de la colline du château", text: "talus et jardins en pente." },
      { icon: Home, title: "Les quartiers pavillonnaires", text: "pelouses et potagers de maisons récentes." },
      { icon: Trees, title: "Vecqueville, Thonnance, Suzannecourt", text: "vergers, prés et jardins de village." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du nombre de galeries et des contrôles nécessaires. Un jardin de ville et un grand verger ne demandent pas le même temps.",
      "Je viens voir, je vous dis s'il s'agit bien d'une taupe, puis vous recevez le prix exact avant de décider.",
    ],
    aside: { icon: FileText, title: "Devis gratuit", text: "Prix connu avant, aucune surprise. Le déplacement est annoncé à l'appel." },
  },
  local: [
    {
      kind: "compare",
      target: true,
      title: "Taupe ou rat taupier : les différences",
      intro: "Dans les vergers de la vallée, les deux se croisent. Les confondre fait perdre du temps et de l'argent.",
      heads: ["La taupe", "Le rat taupier"],
      rows: [
        { label: "Les monticules", left: "Ronds, en dôme, de terre fine, sans trou.", right: "Plus plats, irréguliers, souvent étalés en longueur." },
        { label: "Ce qu'il mange", left: "Des vers et des larves, jamais vos racines.", right: "Les racines des arbres fruitiers, les bulbes, les légumes." },
        { label: "Le signe qui ne trompe pas", left: "Un gazon soulevé, mais des plantes en bonne santé.", right: "Un jeune arbre qui penche ou se laisse arracher à la main." },
        { label: "La solution", left: "Le piégeage mécanique dans sa galerie.", right: "Un traitement adapté aux rongeurs." },
      ],
      after: (
        <>
          Un arbre qui penche, des racines rongées ? Voyez plutôt la{" "}<Link to="/deratisation-joinville" className={textLink}>dératisation à Joinville</Link>.
        </>
      ),
    },
    {
      kind: "text",
      title: "Bords de Marne : des sols où les taupes reviennent",
      paragraphs: [
        "Près de la rivière, la terre reste souple même en été. Les taupes y sont actives plus longtemps, et un terrain voisin non traité peut en renvoyer de nouvelles.",
        "Après le piégeage, gardez un œil sur la terre fraîche. Une taupinière isolée se traite vite ; un réseau installé demande beaucoup plus de temps.",
      ],
      aside: { icon: Droplets, title: "Après une crue ?", text: "Les taupes remontent souvent vers les jardins. Appelez dès les premiers monticules." },
    },
    {
      kind: "dos",
      title: "Pendant le piégeage : ce qu'il faut faire",
      intro: "Quelques règles simples pour que les pièges fassent leur travail.",
      yes: [
        { text: "Laissez les repères en place : ils montrent où sont les pièges." },
        { text: "Gardez les enfants, les chiens et les chats loin des zones marquées." },
        { text: "Notez si de la terre fraîche réapparaît ailleurs." },
        { text: "Appelez-moi si un piège a été dérangé." },
      ],
      no: [
        { text: "Soulever les pièges pour regarder : la taupe sent le dérangement." },
        { text: "Passer la tondeuse sur les zones piégées." },
        { text: "Arroser abondamment près des pièges." },
        { text: "Ajouter vos propres pièges ou produits en même temps." },
      ],
    },
  ],
  call: {
    title: "Des taupes à Joinville ?",
    text: "Dites-moi ce que vous voyez dans le jardin : je vous propose une date.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Combien coûte un taupier à Joinville ?", answer: "C'est sur devis gratuit. Le prix dépend de la surface, des galeries et des contrôles, et vous le connaissez avant toute pose." },
    { question: "Comment savoir si c'est une taupe ou un rat taupier ?", answer: "La taupe fait des monticules ronds et ne touche pas aux racines. Le rat taupier ronge les racines des fruitiers : un jeune arbre qui penche est un signe fort." },
    { question: "Les taupes reviennent-elles après une crue ?", answer: "Souvent, oui : elles quittent les terres inondées et remontent vers les jardins. Mieux vaut agir dès les premiers monticules." },
    { question: "Puis-je tondre pendant le piégeage ?", answer: "Oui, en évitant les zones marquées. Les pièges sont dans la galerie, mais la tondeuse peut abîmer les repères." },
    { question: "Intervenez-vous autour de Joinville ?", answer: "Oui : Thonnance-lès-Joinville, Vecqueville, Rupt, Suzannecourt, Fronville, Gudmont-Villiers, Donjeux, Froncles et toute la vallée. Appelez le 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Depuis Chaumont, je piège dans toute la vallée de la Marne.",
    links: [
      { label: "Taupier Saint-Dizier", to: "/taupes-saint-dizier" },
      { label: "Taupier Froncles", to: "/taupes-froncles" },
      { label: "Taupier Wassy", to: "/taupes-wassy" },
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
    ],
    also: "Aussi à Joinville :",
    note: (
      <>
        Tout sur les taupes et les autres méthodes à éviter sur la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
};

const TaupesJoinville = () => <RodentTownPage town={town} />;

export default TaupesJoinville;
