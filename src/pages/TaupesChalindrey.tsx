import { Link } from "react-router-dom";
import { Factory, Fence, FileText, Home, Landmark, Route, Sprout, Train, Trees, Worm } from "lucide-react";
import heroImage from "@/assets/taupinieres-ligne.jpg";
import RodentTownPage, { RodentTown } from "@/components/RodentTownPage";
import { textLink } from "@/components/ServiceBlocks";

const town: RodentTown = {
  kind: "moles",
  city: "Chalindrey",
  postalCode: "52600",
  region: "Haute-Marne",
  slug: "/taupes-chalindrey",
  title: "Taupier à Chalindrey (52) : piégeage de taupes",
  description:
    "Taupinières à Chalindrey ? Ne perdez plus vos week-ends à les reboucher : un piégeur agréé s'en occupe. Devis gratuit : 07 65 25 67 92.",
  hero: {
    eyebrow: "Jardins de la ville et des écarts",
    text: "Vous rebouchez des taupinières tous les week-ends ? Ça ne sert à rien : la taupe est dessous. Je la piège dans sa galerie, sans produit.",
    highlight: "Fini les week-ends à ratisser",
    signsLabel: "Reboucher, aplatir, inonder : pourquoi ça ne marche pas",
    image: heroImage,
    imageAlt: "Une rangée de taupinières de terre fraîche sur une pelouse",
    imageClassName: "max-lg:brightness-75",
  },
  reviews: ["rigny", "muller", "jc"],
  why: {
    title: "Pourquoi les taupes s'installent-elles à Chalindrey ?",
    intro: "Entre les talus du chemin de fer, les jardins de la ville et les prés des écarts, les taupes trouvent à Chalindrey de quoi s'étendre.",
    items: [
      { icon: Route, title: "Les talus et les bords de voie", text: "de longues bandes d'herbe où les galeries filent loin." },
      { icon: Home, title: "Des jardins de maisons", text: "pelouses et potagers derrière les maisons de la ville." },
      { icon: Sprout, title: "Les prés des écarts", text: "Culmont, Torcenay, Le Pailly : la campagne commence au bout du jardin." },
      { icon: Worm, title: "Une bonne terre", text: "un sol riche, plein de vers de terre." },
    ],
  },
  how: {
    title: "Comment se débarrasser des taupes à Chalindrey ?",
    intro: "Ratisser ou reboucher efface les traces, mais la taupe reste dans ses galeries. La seule façon d'en finir, c'est de l'attraper.",
    steps: [
      { title: "Je laisse parler la terre", text: "Les monticules frais et leur alignement me montrent la galerie active." },
      { title: "Je pose les pièges", text: "Des pièges mécaniques dans les passages, sans produit, signalés pour la famille." },
      { title: "Je contrôle jusqu'au bout", text: "Je relève les pièges et je retire tout quand plus aucune terre ne remonte." },
    ],
    after: (
      <>
        Le détail des saisons et des signes à repérer est sur la page{" "}<Link to="/taupes" className={textLink}>taupier en Haute-Marne</Link>.
      </>
    ),
  },
  where: {
    intro: "De la gare aux écarts, voici où je piège le plus à Chalindrey.",
    items: [
      { icon: Train, title: "Le quartier de la gare", text: "jardins de maisons et talus le long des voies." },
      { icon: Landmark, title: "La mairie et la rue de Langres", text: "jardins clos derrière les maisons du centre." },
      { icon: Home, title: "L'avenue Gambetta", text: "pavillons, pelouses et potagers." },
      { icon: Factory, title: "Près de la rotonde", text: "terrains enherbés et talus." },
      { icon: Fence, title: "Les écarts", text: "fermes, grands terrains et prés." },
      { icon: Trees, title: "Culmont, Torcenay, Le Pailly", text: "jardins de village et vergers." },
    ],
  },
  price: {
    paragraphs: [
      "Le prix dépend de la surface, du nombre de galeries actives et des contrôles prévus.",
      "Je viens voir, puis vous recevez le prix exact et le nombre de passages, avant le premier piège.",
    ],
    aside: { icon: FileText, title: "Devis gratuit", text: "Le prix est fixé avant. Le déplacement est annoncé dès votre appel." },
  },
  local: [
    {
      kind: "compare",
      target: true,
      title: "Reboucher, aplatir, inonder : pourquoi ça ne marche pas",
      intro: "Ce qu'on fait souvent, et ce qui se passe vraiment sous la terre.",
      heads: ["Ce qu'on fait", "Ce qui se passe"],
      rows: [
        { label: "Reboucher chaque matin", left: "Les monticules disparaissent un jour.", right: "La taupe recreuse la nuit suivante, parfois ailleurs." },
        { label: "Passer le rouleau", left: "La pelouse paraît plate.", right: "Les galeries actives sont rouvertes aussitôt." },
        { label: "Inonder au tuyau", left: "La taupe s'éloigne un temps.", right: "Elle revient quand le sol sèche, le terrain en plus abîmé." },
        { label: "Piéger dans la galerie", left: "Un passage de pose, puis des contrôles.", right: "La taupe est attrapée : les monticules s'arrêtent." },
      ],
    },
    {
      kind: "text",
      title: "Le long des voies et des talus",
      paragraphs: [
        "À Chalindrey, les talus du chemin de fer et les bords de route forment de longs couloirs d'herbe. Les taupes y circulent et entrent dans les jardins qui les bordent.",
        "Si votre terrain touche un talus, c'est souvent de ce côté que les taupinières apparaissent en premier. Je pose les pièges près de cette limite, sur votre terrain uniquement.",
      ],
      aside: { icon: Route, title: "Le talus ne vous appartient pas ?", text: "Je ne piège que chez vous. Pour le domaine public, voyez avec la mairie." },
    },
    {
      kind: "dos",
      title: "Avant ma visite",
      intro: "Quelques gestes simples pour aller plus vite.",
      yes: [
        { text: "Arrêtez de reboucher quelques jours avant mon passage." },
        { text: "Notez d'où arrivent les monticules : talus, pré, voisin." },
        { text: "Signalez les tuyaux et câbles enterrés." },
        { text: "Prévenez-moi si un chien circule dans le jardin." },
      ],
      no: [
        { text: "Ratisser toute la pelouse la veille." },
        { text: "Verser des produits dans les trous." },
        { text: "Poser vos propres pièges en même temps." },
        { text: "Toucher aux pièges entre deux contrôles." },
      ],
    },
  ],
  call: {
    title: "Des taupes à Chalindrey ?",
    text: "Dites-moi la surface du jardin et d'où viennent les monticules : je vous propose une date.",
    contactLabel: "Devis gratuit",
  },
  faq: [
    { question: "Combien coûte un taupier à Chalindrey ?", answer: "Le devis est gratuit. Le prix dépend de la surface, des galeries et des contrôles, et vous le connaissez avant de vous engager." },
    { question: "Faut-il reboucher les taupinières ?", answer: "Pas avant ma visite : les monticules frais m'indiquent où poser les pièges. Une fois la taupe attrapée, vous pourrez tout aplanir." },
    { question: "Les taupes viennent-elles des talus ?", answer: "Souvent, oui : les talus enherbés servent de couloirs. C'est pour ça qu'il faut surveiller ce côté du jardin." },
    { question: "Combien de passages faut-il ?", answer: "Une pose, puis des contrôles réguliers jusqu'à l'arrêt des monticules. Le nombre prévu est écrit dans le devis." },
    { question: "Intervenez-vous autour de Chalindrey ?", answer: "Oui : Culmont, Torcenay, Le Pailly, Noidant-Chatenoy, Violot, Les Loges, Chaudenay, Saint-Vallier-sur-Marne, Heuilley-le-Grand et tout le secteur. Mon numéro : 07 65 25 67 92." },
  ],
  nearby: {
    intro: "Entre Langres et la Haute-Saône, je piège dans tout le secteur.",
    links: [
      { label: "Taupier Langres", to: "/taupes-langres" },
      { label: "Taupier Bourbonne-les-Bains", to: "/taupes-bourbonne-les-bains" },
      { label: "Taupier Nogent", to: "/taupes-nogent" },
      { label: "Taupier Chaumont", to: "/taupes-chaumont" },
    ],
    also: "Aussi à Chalindrey :",
    note: (
      <>
        Des bulbes et des racines mangés ? C'est un campagnol : voyez la{" "}<Link to="/deratisation-chalindrey" className={textLink}>dératisation à Chalindrey</Link>.
      </>
    ),
  },
};

const TaupesChalindrey = () => <RodentTownPage town={town} />;

export default TaupesChalindrey;
