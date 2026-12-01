import { Link } from "react-router-dom";
import { Building2, Droplets, FileText, Flower2, House, Landmark, Leaf, ShieldCheck, Trees, Trophy, Waves, Worm } from "lucide-react";
import heroImage from "@/assets/taupe-hero.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Chaumont",
  postalCode: "52000",
  region: "Haute-Marne",
  slug: "/taupes-chaumont",
  title: "Taupier à Chaumont (52) : piégeage de taupes | Devis gratuit",
  description:
    "Les taupes ruinent votre pelouse à Chaumont ou Brottes ? Un piégeur agréé s'en occupe, sans produit chimique. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Votre taupier à Chaumont",
    text: "Des taupinières sur la pelouse, le potager soulevé ? Je repère les galeries actives et je piège, sans produit chimique.",
    highlight: "Piégeur agréé, pièges mécaniques sans produit",
    signsLabel: "Taupe, campagnol ou rat taupier ? Faire la différence",
    image: heroImage,
    imageAlt: "Taupe en gros plan, pelage noir et grandes pattes roses",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["bromann", "muller", "jc"],
  why: {
    title: "Pourquoi une taupe s'installe-t-elle dans votre jardin ?",
    intro: "Elle ne s'intéresse ni à vos légumes ni à vos fleurs : elle chasse les vers de terre. Un jardin vivant est pour elle un garde-manger.",
    items: [
      { icon: Worm, title: "Des vers de terre", text: "une terre riche et vivante la nourrit toute l'année. C'est plutôt bon signe pour votre sol." },
      { icon: Droplets, title: "Un sol souple", text: "une pelouse arrosée ou un fond de vallée se creusent sans effort." },
      { icon: Leaf, title: "Un coin tranquille", text: "un jardin peu piétiné, une lisière, un verger où personne ne passe." },
      { icon: Trees, title: "Le voisinage", text: "un pré, un bois ou un terrain vague à côté : une galerie vide est vite reprise." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes efficacement ?",
    intro: "Aplatir les taupinières ou verser un produit dans les trous ne sert à rien : la taupe reste. Ce qui marche, c'est un piège bien placé dans la bonne galerie.",
    steps: [
      { title: "Je repère les galeries actives", text: "Toutes ne servent plus. Je cherche la terre fraîche et les passages empruntés chaque jour, souvent le long d'une haie ou d'une allée." },
      { title: "Je pose des pièges mécaniques", text: "Dans le passage principal, sans odeur ni produit chimique, et signalés pour que personne n'y touche." },
      { title: "Je contrôle et je retire", text: "Je relève les pièges, je les déplace si besoin, et je retire tout le matériel quand l'activité s'arrête." },
    ],
    after: (
      <>
        Entre deux passages, gardez les enfants et les animaux loin des zones signalées. Tout savoir sur la page{" "}
        <Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "Pavillons, jardins de ville ou espaces verts : voici où je pose le plus de pièges à Chaumont.",
    items: [
      { icon: House, title: "Brottes", text: "pelouses de pavillons, potagers et haies : le terrain idéal pour une taupe." },
      { icon: Building2, title: "Le Cavalier et La Rochotte", text: "espaces verts au pied des immeubles, que le bailleur fait entretenir." },
      { icon: Landmark, title: "Centre et quartier Foch", text: "jardins de ville clos et cours plantées, où une seule taupe se remarque vite." },
      { icon: Waves, title: "Vallée de la Suize", text: "fonds humides et jardins au bord de l'eau : un sol souple, plein de vers." },
      { icon: Flower2, title: "Chamarandes-Choignes et Brethenay", text: "grands terrains, vergers et prairies en bord de village." },
      { icon: Trophy, title: "Stades et cimetières", text: "un sol bosselé, avec un vrai risque de chute pour les joueurs et les visiteurs." },
    ],
  },
  price: {
    paragraphs: [
      "Il n'y a pas de tarif unique : le prix dépend de la surface, de l'étendue des galeries et du nombre de contrôles. Quelques taupinières groupées sur une pelouse ne demandent pas le même travail qu'un verger entier.",
      "Je regarde d'abord le terrain, puis vous recevez le prix et le nombre de passages prévus, avant de vous engager.",
    ],
    aside: {
      icon: FileText,
      title: "Le prix avant le premier piège",
      text: "Le devis est gratuit et dit ce qu'il comprend. Le déplacement vous est annoncé dès votre appel.",
    },
  },
  local: [
    {
      kind: "compare",
      target: true,
      title: "Taupe, campagnol ou rat taupier : comment savoir ?",
      intro: "Les traces se ressemblent, mais ce ne sont pas les mêmes animaux, ni le même traitement.",
      heads: ["La taupe", "Campagnol ou rat taupier"],
      rows: [
        { label: "Les monticules", left: "En dôme, ronds, de terre fine, sans trou visible.", right: "Plus plats et irréguliers, souvent avec un trou ouvert à côté." },
        { label: "Ce qu'il mange", left: "Des vers et des larves. Elle ne touche pas à vos légumes.", right: "Des racines, des bulbes, des carottes, les racines des arbres fruitiers." },
        { label: "Les dégâts", left: "Gazon soulevé, semis déchaussés, tonte difficile.", right: "Plantes qui fanent d'un coup, jeunes arbres qui penchent ou se déracinent." },
        { label: "La solution", left: "Le piégeage dans la galerie.", right: "Un autre traitement : c'est un rongeur." },
      ],
      after: (
        <>
          Des racines ou des légumes rongés par en dessous ? Ce n'est sans doute pas une taupe : voyez la{" "}
          <Link to="/deratisation-chaumont" className={textLink}>dératisation à Chaumont</Link>.
        </>
      ),
    },
    {
      kind: "dos",
      title: "Avant ma visite : les bons gestes",
      intro: "Ce que vous faites avant mon passage m'aide à trouver plus vite les bonnes galeries.",
      yes: [
        { text: "Laissez les taupinières fraîches telles quelles : ce sont elles qui me guident." },
        { text: "Notez où la terre remonte, et depuis quand." },
        { text: "Signalez les tuyaux d'arrosage, les câbles enterrés et le robot de tonte." },
        { text: "Prévenez-moi si un chien ou un chat circule dans le jardin." },
      ],
      no: [
        { text: "Aplatir et ratisser tout le terrain : les traces fraîches disparaissent." },
        { text: "Verser de l'essence, de la javel ou des produits dans les trous : ils polluent le sol." },
        { text: "Compter sur les appareils à ultrasons : la taupe s'y habitue ou creuse un peu plus loin." },
        { text: "Toucher ou déplacer les pièges entre deux passages." },
      ],
    },
    {
      kind: "levels",
      title: "À quelle saison les taupes sont-elles le plus visibles ?",
      intro: "La taupe n'hiberne pas : elle creuse toute l'année. Mais ses taupinières ne se voient pas autant selon la saison.",
      items: [
        { title: "Printemps", text: "Les mâles cherchent les femelles et creusent beaucoup. Les petits naissent au nid." },
        { title: "Été", text: "Quand le sol sèche, la taupe descend plus profond : on la voit moins, mais elle est toujours là." },
        { title: "Automne", text: "Avec les pluies, la terre redevient souple et les taupinières réapparaissent partout." },
        { title: "Hiver", text: "Elle continue à creuser, même sous la neige. Les monticules frais se repèrent bien." },
      ],
    },
    {
      kind: "text",
      title: "Communes, clubs, campings : on s'organise",
      paragraphs: [
        "Un terrain de football bosselé, des allées de cimetière soulevées, une pelouse de camping trouée : les taupes posent aussi un problème de sécurité pour le public.",
        <>
          Je pose les pièges aux heures creuses et je signale chaque zone. Pour une commune, je fournis un devis pour engager la dépense et je facture par Chorus Pro.{" "}
          <Link to="/deratisation-collectivites" className={textLink}>Voir l'offre pour les communes</Link>.
        </>,
      ],
      aside: {
        icon: ShieldCheck,
        title: "Piégeur agréé",
        text: "Je suis piégeur agréé et titulaire du Certibiocide (n° N0857 93).",
      },
    },
  ],
  call: {
    title: "Des taupes à Chaumont ?",
    text: "Dites-moi la surface du terrain et depuis quand les taupinières apparaissent : je vous propose une date.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    {
      question: "Quel est le prix d'un taupier à Chaumont ?",
      answer: "Il dépend de la surface, de l'étendue des galeries et du nombre de contrôles. Je regarde le terrain, puis vous recevez un devis gratuit avec le prix exact, avant le premier piège.",
    },
    {
      question: "Dix taupinières, est-ce dix taupes ?",
      answer: "Non. Une seule taupe peut faire de nombreux monticules dans son réseau de galeries. Ce qui compte, c'est de trouver les passages qu'elle utilise chaque jour.",
    },
    {
      question: "Le piégeage utilise-t-il des produits chimiques ?",
      answer: "Non. Je pose des pièges mécaniques, sans aucun produit. Il faut seulement tenir les enfants et les animaux à l'écart des zones signalées.",
    },
    {
      question: "Combien de temps dure le piégeage ?",
      answer: "Cela dépend du terrain et du nombre de taupes : de quelques jours à quelques semaines, avec des contrôles réguliers. Le nombre de passages prévus est indiqué dans le devis.",
    },
    {
      question: "Une taupe peut-elle revenir ?",
      answer: "Oui, depuis un terrain voisin : une galerie libre est vite reprise. Surveillez la terre fraîche : les premières taupinières se traitent plus vite qu'un réseau installé.",
    },
    {
      question: "Intervenez-vous autour de Chaumont ?",
      answer: "Oui : Chamarandes-Choignes, Brethenay, Condes, Riaucourt, Treix, Jonchery, Euffigneix, Verbiesles, Luzy-sur-Marne, Semoutiers-Montsaon et les autres communes du secteur. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92.",
    },
  ],
  nearby: {
    intro: "Basé aux portes de Chaumont, je pose mes pièges partout en Haute-Marne.",
    links: [
      { label: "Taupier Langres", to: "/taupes-langres" },
      { label: "Taupier Saint-Dizier", to: "/taupes-saint-dizier" },
      { label: "Taupier Bologne", to: "/taupes-bologne" },
      { label: "Taupier Nogent", to: "/taupes-nogent" },
    ],
    also: "Un autre nuisible à Chaumont ?",
    note: (
      <>
        Des carottes mangées par en dessous ? Pensez au campagnol, un rongeur : voyez la{" "}
        <Link to="/deratisation-chaumont" className={textLink}>dératisation à Chaumont</Link>.
      </>
    ),
  },
};

const TaupesChaumont = () => <RodentTownPage town={town} />;

export default TaupesChaumont;
