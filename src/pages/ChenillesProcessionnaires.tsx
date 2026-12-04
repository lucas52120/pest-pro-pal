import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Ban,
  Baby,
  Building2,
  CalendarDays,
  Castle,
  Dog,
  FileText,
  Flower2,
  Footprints,
  Hand,
  Home,
  Info,
  Landmark,
  MapPin,
  Phone,
  School,
  Scissors,
  Search,
  ShieldCheck,
  Snowflake,
  Sun,
  Target,
  Tent,
  TreeDeciduous,
  TreePine,
  TriangleAlert,
  Wind,
} from "lucide-react";
import heroImage from "@/assets/processionnaire-hero.jpg";
import pineNestImage from "@/assets/processionnaire-pin-nid.jpg";
import oakNestImage from "@/assets/processionnaire-chene-nid.jpg";
import Navbar from "@/components/Navbar";
import Reassurance from "@/components/Reassurance";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { breadcrumbsFrom } from "@/components/Breadcrumbs";
import {
  CallBand,
  Callout,
  CardGrid,
  CheckList,
  CityPills,
  FaqList,
  GuideBlock,
  PlaceGrid,
  Section,
  ServiceHero,
  ServiceStep,
  StepRow,
  photoClass,
  textLink,
} from "@/components/ServiceBlocks";
import { LOCAL_BUSINESS } from "@/data/business";

const TITLE = "Chenille processionnaire en Haute-Marne (52) | Destruction des nids";
const DESCRIPTION =
  "Nids de chenilles processionnaires du pin ou du chêne à Chaumont, Langres, Saint-Dizier et en Haute-Marne : retrait des nids, écopièges, traitement bio. Devis gratuit.";
const URL = "https://gf-nuisibles.fr/chenilles-processionnaires";

const DANGERS = [
  { icon: Wind, title: "Des poils qui volent", text: "chaque chenille porte des milliers de poils urticants. Elle les libère quand elle se sent menacée, et le vent les emporte." },
  { icon: Hand, title: "Démangeaisons et allergies", text: "plaques rouges qui grattent, yeux irrités, gêne pour respirer. Chez les personnes sensibles, la réaction peut être grave." },
  { icon: Dog, title: "Un vrai danger pour les chiens", text: "un chien qui renifle ou lèche une chenille peut avoir la langue et la bouche gravement brûlées." },
  { icon: TriangleAlert, title: "Des nids urticants pendant des années", text: "même vides, les nids gardent leurs poils. À l'abri de la pluie, ils restent urticants longtemps." },
];

const METHODS = [
  { icon: Scissors, title: "Le retrait des nids", text: "je coupe les nids dans l'arbre et je les détruis. À la perche, à l'échelle ou en nacelle pour les grands arbres." },
  { icon: TreePine, title: "Les écopièges", text: "une collerette posée autour du tronc. Quand les chenilles descendent pour s'enterrer, elles tombent dans un sac au lieu d'aller au sol." },
  { icon: Flower2, title: "Le traitement biologique", text: "une pulvérisation de Bacillus thuringiensis, un produit d'origine naturelle qui cible les chenilles quand elles sont encore jeunes." },
  { icon: Target, title: "Les pièges à phéromones", text: "en été, ils attirent et capturent les papillons mâles avant la ponte. Moins de papillons, moins de nids l'hiver suivant." },
];

const PINE_CALENDAR = [
  { icon: Sun, title: "Juin à août", text: "les papillons volent et pondent sur les aiguilles. C'est le moment des pièges à phéromones." },
  { icon: Flower2, title: "Septembre et octobre", text: "les jeunes chenilles grignotent les aiguilles. Le traitement biologique est le plus efficace à ce stade." },
  { icon: Snowflake, title: "De l'automne à l'hiver", text: "les nids blancs se voient au bout des branches. On les retire et on pose les écopièges avant la descente." },
  { icon: Footprints, title: "De la fin de l'hiver au printemps", text: "les chenilles descendent en file indienne pour s'enterrer. C'est la période la plus dangereuse au sol." },
];

const STEPS: ServiceStep[] = [
  { step: 1, icon: Phone, title: "Votre appel", text: "Vous me dites ce que vous voyez et où. Une photo du nid ou des chenilles m'aide beaucoup." },
  { step: 2, icon: Search, title: "Le repérage", text: "Je confirme l'espèce, je compte les nids et je regarde comment y accéder : perche, échelle ou nacelle." },
  { step: 3, icon: FileText, title: "Le devis", text: "Vous connaissez le prix et la méthode avant de vous engager." },
  { step: 4, icon: ShieldCheck, title: "L'intervention", text: "En tenue de protection, je retire les nids, je pose les pièges ou je traite, selon la saison." },
  { step: 5, icon: CalendarDays, title: "La suite", text: "Je vous dis quoi surveiller et à quel moment agir l'an prochain pour que les nids ne reviennent pas." },
];

const PRICE_FACTORS = [
  { title: "Le nombre de nids", text: "un nid dans un petit pin ou plusieurs arbres touchés dans un parc." },
  { title: "La hauteur", text: "un nid accessible à la perche, à l'échelle, ou un grand arbre qui demande une nacelle." },
  { title: "La méthode", text: "retrait des nids, écopièges, traitement biologique ou pièges à phéromones, seuls ou combinés." },
  { title: "Le suivi", text: "une intervention ponctuelle, ou un plan sur l'année pour un jardin, une commune ou une entreprise." },
];

const PLACES = [
  { icon: Home, title: "Un jardin", text: "un pin, un cèdre ou un chêne près de la maison, de la terrasse ou de l'endroit où jouent les enfants." },
  { icon: School, title: "Écoles et crèches", text: "les cours et les espaces verts où passent les enfants : on agit avant les processions du printemps." },
  { icon: Landmark, title: "Communes", text: "parcs, cimetières, terrains de sport, chemins de promenade et abords des bâtiments publics." },
  { icon: Tent, title: "Campings et gîtes", text: "les emplacements sous les pins et les chênes, avant l'arrivée des vacanciers." },
  { icon: Building2, title: "Entreprises", text: "parkings, haies et espaces verts autour des bureaux, des ateliers ou des entrepôts." },
  { icon: Baby, title: "Si vous avez des enfants ou un chien", text: "c'est une raison de ne pas attendre : ce sont eux qui touchent le plus souvent les chenilles." },
];

const TOWNS = [
  { icon: Landmark, title: "Chenilles processionnaires à Chaumont", text: "les signalements de processionnaire du pin se confirment autour de Chaumont. Je suis installé à quelques minutes, à Semoutiers-Montsaon." },
  { icon: Castle, title: "Chenilles processionnaires à Langres", text: "la processionnaire du pin avance de Chaumont vers le sud-est, en direction de Langres. Mieux vaut surveiller les pins dès maintenant." },
  { icon: Building2, title: "Chenilles processionnaires à Saint-Dizier", text: "l'ouest de la Haute-Marne est touché depuis 2018, au contact de la Marne où l'insecte progresse vers le nord." },
];

const SIGNS = [
  { title: "Un nid blanc, comme une boule de coton, au bout des branches d'un pin", text: "processionnaire du pin. Il se voit de l'automne au printemps." },
  { title: "Des chenilles en file indienne sur le sol", text: "processionnaire du pin qui descend s'enterrer, de la fin de l'hiver au printemps." },
  { title: "Une toile grise collée contre le tronc d'un chêne", text: "processionnaire du chêne, de mai à l'été." },
  { title: "Des chenilles qui montent ou descendent le long d'un chêne", text: "processionnaire du chêne, qui sort la nuit pour manger les feuilles." },
  { title: "Des aiguilles de pin rongées ou un chêne qui perd ses feuilles au printemps", text: "les chenilles mangent le feuillage : l'arbre s'affaiblit." },
  { title: "Des démangeaisons après un passage au jardin", text: "des poils urticants peuvent être présents même sans voir de chenilles." },
];

const CONTACT_STEPS = [
  { title: "Sur la peau", text: "ne frottez pas et ne grattez pas. Prenez une douche tiède et changez de vêtements." },
  { title: "Dans les yeux", text: "rincez abondamment à l'eau et consultez un médecin." },
  { title: "Gêne pour respirer, gonflement du visage", text: "appelez le 15 sans attendre." },
  { title: "Votre chien a touché une chenille", text: "rincez-lui la bouche à l'eau sans frotter, et allez chez le vétérinaire en urgence." },
  { title: "Les vêtements", text: "lavez-les à part, sans les secouer." },
];

const MISTAKES = [
  { icon: Hand, title: "Toucher un nid à mains nues", text: "même un nid vide ou tombé au sol libère des poils urticants." },
  { icon: Wind, title: "Couper un nid par grand vent", text: "les poils s'envolent et se déposent sur la terrasse, le linge ou le bac à sable." },
  { icon: Ban, title: "Brûler un nid dans l'arbre", text: "c'est dangereux pour l'arbre et pour vous, et les poils se dispersent avec la fumée." },
  { icon: Footprints, title: "Laisser passer une procession", text: "écraser ou balayer les chenilles libère leurs poils. Éloignez les enfants et les chiens, et appelez." },
];

const FAQ_ITEMS = [
  {
    question: "Quel est le prix pour enlever un nid de chenilles processionnaires ?",
    answer:
      "Le prix d'une destruction de nids dépend du nombre de nids, de leur hauteur et de la méthode. Un nid accessible à la perche ne demande pas le même travail qu'un grand pin où il faut une nacelle. Après avoir vu la situation, je vous donne un devis gratuit avec le prix exact.",
  },
  {
    question: "Qui appeler pour un nid de chenilles processionnaires ?",
    answer:
      "Une entreprise équipée pour travailler en hauteur et en tenue de protection. En Haute-Marne, vous pouvez m'appeler au 07 65 25 67 92, 7j/7 de 7h à 23h, ou m'envoyer une photo du nid.",
  },
  {
    question: "Quand faut-il enlever les nids ?",
    answer:
      "Pour la processionnaire du pin, de l'automne à la fin de l'hiver, avant que les chenilles ne descendent en procession. Pour celle du chêne, on agit au printemps sur les jeunes chenilles, puis on retire les nids du tronc, qui restent urticants après leur départ.",
  },
  {
    question: "Le traitement est-il obligatoire ?",
    answer:
      "Depuis le décret du 25 avril 2022, les chenilles processionnaires du pin et du chêne sont classées parmi les espèces nuisibles à la santé humaine. Le préfet peut fixer des mesures de lutte, et le maire peut s'appuyer dessus pour demander aux propriétaires d'agir. Renseignez-vous auprès de votre mairie.",
  },
  {
    question: "Puis-je enlever le nid moi-même ?",
    answer:
      "C'est déconseillé. Les poils se détachent au moindre choc, se dispersent avec le vent et provoquent des réactions parfois sévères. Il faut une protection complète, du matériel pour travailler en hauteur, et détruire le nid sans le disperser.",
  },
  {
    question: "Mon chien a touché une chenille processionnaire, que faire ?",
    answer:
      "Rincez-lui la bouche à l'eau, sans frotter, et allez chez le vétérinaire en urgence. Une langue qui gonfle ou qui change de couleur, ou un chien qui bave beaucoup, sont des signes à ne pas laisser passer.",
  },
  {
    question: "Comment fonctionne un écopiège ?",
    answer:
      "C'est une collerette posée autour du tronc du pin. Quand les chenilles descendent pour s'enterrer, elles suivent le tronc, entrent dans la collerette et finissent dans un sac rempli de terre au lieu d'aller dans le jardin. Il doit être posé avant les premières processions.",
  },
  {
    question: "Le traitement biologique est-il dangereux ?",
    answer:
      "Il utilise Bacillus thuringiensis, une bactérie présente naturellement dans le sol, qui agit sur les chenilles quand elles mangent les feuilles traitées. Il est appliqué sur les jeunes chenilles : à l'automne pour le pin, au printemps pour le chêne.",
  },
  {
    question: "Comment reconnaître la processionnaire du pin et celle du chêne ?",
    answer:
      "Celle du pin fait un nid blanc et soyeux au bout des branches des pins, parfois des cèdres, bien visible l'hiver. Celle du chêne tisse une toile grise contre le tronc ou les grosses branches des chênes, au printemps et en été.",
  },
  {
    question: "Dans quelles communes intervenez-vous ?",
    answer:
      "Partout en Haute-Marne : Chaumont, Langres, Saint-Dizier, Nogent, Joinville, Wassy, Bourbonne-les-Bains, Montier-en-Der, Chalindrey et les villages autour, ainsi que vers Bar-sur-Aube, Troyes, Vitry-le-François et Neufchâteau. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92.",
  },
];

const TOWN_LINKS = [
  { label: "Chenilles processionnaires Chaumont", to: "/chenilles-processionnaires-chaumont" },
  { label: "Chenilles processionnaires Langres", to: "/chenilles-processionnaires-langres" },
  { label: "Chenilles processionnaires Saint-Dizier", to: "/chenilles-processionnaires-saint-dizier" },
];

const SERVICE_LINKS = [
  { label: "Guêpes et frelons", to: "/guepes-frelons" },
  { label: "Désinsectisation", to: "/desinsectisation" },
  { label: "Taupes", to: "/taupes" },
  { label: "Communes et collectivités", to: "/deratisation-collectivites" },
  { label: "Entreprises et entrepôts", to: "/deratisation-entreprises" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    LOCAL_BUSINESS,
    {
      "@type": "Service",
      url: URL,
      name: "Destruction de nids de chenilles processionnaires en Haute-Marne (52)",
      serviceType: "Lutte contre les chenilles processionnaires",
      description: DESCRIPTION,
      provider: { "@id": LOCAL_BUSINESS["@id"] },
      areaServed: LOCAL_BUSINESS.areaServed,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://gf-nuisibles.fr/" },
        { "@type": "ListItem", position: 2, name: "Nos services", item: "https://gf-nuisibles.fr/#services" },
        { "@type": "ListItem", position: 3, name: "Chenilles processionnaires", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

const ChenillesProcessionnaires = () => (
  <>
    <SEO title={TITLE} description={DESCRIPTION} path="/chenilles-processionnaires" />
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
    <Navbar />

    <ServiceHero
      breadcrumbs={breadcrumbsFrom(jsonLd)}
      eyebrow="Destruction des nids pour particuliers, écoles et communes"
      title="Chenilles processionnaires en Haute-Marne (52)"
      text="Un nid blanc dans un pin, des chenilles en file indienne dans le jardin ? Leurs poils urticants sont dangereux pour les enfants et les chiens. Je retire les nids, je pose des écopièges et je traite au bon moment, partout en Haute-Marne."
      highlight="Retrait des nids à la perche, à l'échelle ou en nacelle"
      signsLabel="Pin ou chêne ? Voir comment les reconnaître"
      image={heroImage}
      imageAlt="Chenilles processionnaires en file indienne sur un rocher"
      icon={TreePine}
    />

    <main>
      <Section
        muted
        title="Pourquoi les chenilles processionnaires sont dangereuses"
        intro="Ce n'est pas la chenille qui pique : ce sont ses poils, très légers, qui se détachent et se dispersent."
      >
        <CardGrid items={DANGERS} />
      </Section>

      <Section title="Processionnaire du pin : les nids blancs dans les pins">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <img src={pineNestImage} alt="Nid soyeux de chenilles processionnaires au bout d'une branche de pin" loading="lazy" className={photoClass} />
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Elle vit dans les <strong className="text-primary">pins, et parfois les cèdres</strong>. À l'automne, les chenilles tissent un nid blanc au bout des branches, bien visible tout l'hiver.
            </p>
            <p>
              À la fin de l'hiver, elles quittent le nid et descendent en procession, l'une derrière l'autre, pour s'enterrer au pied de l'arbre. C'est là qu'on les croise dans les jardins et les cours d'école.
            </p>
            <p>
              <strong className="text-primary">Le bon moment pour agir :</strong> avant cette descente, en retirant les nids et en posant des écopièges.
            </p>
          </div>
        </div>
      </Section>

      <Section muted title="Processionnaire du chêne : la toile grise sur le tronc">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Elle s'attaque aux <strong className="text-primary">chênes</strong>. Les chenilles apparaissent au printemps et tissent une toile grise contre le tronc ou les grosses branches, souvent à hauteur d'homme.
            </p>
            <p>
              La nuit, elles montent en procession manger les feuilles, puis redescendent au nid. Leurs poils urticants restent dans la toile bien après leur départ.
            </p>
            <p>
              <strong className="text-primary">Le bon moment pour agir :</strong> un traitement biologique sur les jeunes chenilles au printemps, puis le retrait des nids du tronc.
            </p>
          </div>
          <img src={oakNestImage} alt="Nid de chenilles processionnaires du chêne collé contre le tronc d'un chêne" loading="lazy" className={photoClass} />
        </div>
      </Section>

      <Section title="Destruction des nids et traitement contre les chenilles processionnaires" intro="Il n'y a pas une méthode miracle : on choisit selon l'espèce, la saison et la hauteur des nids, et on les combine souvent.">
        <CardGrid items={METHODS} />
        <div className="mt-8">
          <Callout icon={TreeDeciduous} title="Même en haut d'un grand arbre">
            Les nids accessibles se retirent à la perche ou à l'échelle. Pour les grands pins et les grands chênes, j'interviens en nacelle.
          </Callout>
        </div>
      </Section>

      <Section muted title="Quand agir contre la processionnaire du pin ?" intro="Chaque méthode a sa saison. Agir au bon moment évite les processions du printemps.">
        <CardGrid items={PINE_CALENDAR} />
      </Section>

      <Section title="Comment se passe l'intervention ?">
        <StepRow steps={STEPS} />
        <div className="mt-8">
          <Callout icon={Info} title="En attendant mon passage">
            Éloignez les enfants et les animaux du pied de l'arbre, ne touchez pas au nid et n'étendez pas de linge à côté. Si vous le pouvez, prenez le nid en photo depuis le sol.
          </Callout>
        </div>
      </Section>

      <Section muted title="Quel est le prix pour enlever des nids de chenilles processionnaires ?">
        <p className="mb-10 max-w-3xl text-lg leading-relaxed text-foreground/80">
          <strong className="text-primary">Il n'y a pas de tarif unique.</strong> Un nid dans un petit pin et un parc de grands chênes n'ont rien à voir. Le devis est gratuit et vous donne le prix exact.
        </p>
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <CheckList items={PRICE_FACTORS} />
          <Callout icon={FileText} title="Un devis gratuit, avant de vous engager">
            Il précise le nombre de nids, la méthode, le matériel nécessaire pour atteindre les nids et ce qui est compris.
          </Callout>
        </div>
      </Section>

      <CallBand
        title="Un nid de chenilles processionnaires chez vous ?"
        text="Envoyez-moi une photo du nid ou décrivez ce que vous voyez : on regarde ensemble ce qu'il faut faire, et quand."
        contactLabel="Devis gratuit"
      />

      <Section title="Chez les particuliers, les communes et les professionnels" intro="Partout où des enfants, des promeneurs ou des animaux passent sous des pins ou des chênes.">
        <PlaceGrid items={PLACES} />
      </Section>

      <Section muted title="Les chenilles processionnaires progressent en Haute-Marne">
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted-foreground">
          <p>
            D'après le Département de la santé des forêts, la <strong className="text-primary">processionnaire du pin</strong> gagne la Haute-Marne par l'ouest et le sud depuis 2018. Les signalements se confirment autour de Chaumont, et l'insecte avance vers Langres.
          </p>
          <p>
            La <strong className="text-primary">processionnaire du chêne</strong> est elle aussi présente par endroits dans le département. Ses populations varient beaucoup d'une année à l'autre, selon la météo du printemps.
          </p>
          <p>
            Depuis le décret du 25 avril 2022, les deux espèces sont classées parmi les espèces nuisibles à la santé humaine.
          </p>
        </div>
      </Section>

      <section className="section-padding bg-secondary">
        <div className="container-narrow space-y-6">
          <GuideBlock
            id="reconnaitre"
            title="Pin ou chêne ? Les signes qui aident"
            intro="L'arbre et la forme du nid suffisent presque toujours à savoir de quelle chenille il s'agit."
            summary="Voir les signes"
            open
          >
            <CheckList items={SIGNS} />
          </GuideBlock>
          <GuideBlock title="Que faire en cas de contact ?" intro="Les bons gestes, pour vous comme pour votre chien." summary="Voir les bons gestes">
            <CheckList items={CONTACT_STEPS} />
          </GuideBlock>
          <GuideBlock title="Les erreurs à éviter" intro="Elles partent d'une bonne intention, mais dispersent souvent les poils urticants." summary="Voir les erreurs les plus courantes">
            <CardGrid items={MISTAKES} />
          </GuideBlock>
        </div>
      </section>

      <Section title="Questions fréquentes sur les chenilles processionnaires">
        <FaqList items={FAQ_ITEMS} />
      </Section>

      <Section
        muted
        title="Chenilles processionnaires à Chaumont, Langres, Saint-Dizier et dans toute la Haute-Marne"
        intro="Basé aux portes de Chaumont, à Semoutiers-Montsaon, je me déplace dans toutes les communes du département."
      >
        <PlaceGrid items={TOWNS} />
        <div className="mt-8">
          <CityPills links={TOWN_LINKS} />
        </div>
        <p className="my-8 leading-relaxed text-muted-foreground">
          J'interviens aussi à Nogent, Joinville, Wassy, Bourbonne-les-Bains, Montier-en-Der, Chalindrey, Bologne et Froncles, et dans les villages comme Biesles, Rolampont, Vignory, Doulaincourt, Fayl-Billot, Chevillon, Châteauvillain ou Arc-en-Barrois.
        </p>
        <CityPills links={SERVICE_LINKS} />
        <p className="mt-8 leading-relaxed text-muted-foreground">
          <strong className="text-primary">Un autre nuisible ?</strong> Voyez aussi la{" "}
          <Link to="/deratisation" className={textLink}>dératisation en Haute-Marne</Link>, les{" "}
          <Link to="/guepes-frelons" className={textLink}>nids de guêpes et frelons</Link> ou la{" "}
          <Link to="/desinsectisation" className={textLink}>désinsectisation</Link>.
        </p>
        <Link to="/zone-intervention" className={`mt-6 inline-flex items-center gap-2 ${textLink}`}>
          <MapPin className="h-5 w-5 text-accent" aria-hidden="true" />
          Voir la zone d'intervention
        </Link>
      </Section>
    </main>

    <Reassurance />
    <Footer />
  </>
);

export default ChenillesProcessionnaires;
