import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  BedDouble,
  Bug,
  Building2,
  Castle,
  ClipboardCheck,
  Droplets,
  FileText,
  Home,
  Hourglass,
  Info,
  KeyRound,
  Landmark,
  Leaf,
  MapPin,
  Package,
  PawPrint,
  Refrigerator,
  Phone,
  Search,
  Shirt,
  SprayCan,
  Store,
  Target,
  Tractor,
  Utensils,
  Warehouse,
  Wheat,
} from "lucide-react";
import heroImage from "@/assets/mouche-hero.jpg";
import triboliumImage from "@/assets/tribolium.jpg";
import stinkBugImage from "@/assets/punaise-diabolique.jpg";
import antsImage from "@/assets/fourmis-colonie.jpg";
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

const TITLE = "Entreprise de désinsectisation en Haute-Marne (52) | GF Nuisibles";
const DESCRIPTION =
  "Cafards, punaises de lit, fourmis, puces… Entreprise de désinsectisation à Chaumont, Langres, Saint-Dizier et dans toute la Haute-Marne. Devis gratuit : 07 65 25 67 92.";
const URL = "https://gf-nuisibles.fr/desinsectisation";

const INSECTS = [
  { icon: Refrigerator, title: "Cafards et blattes", text: "des insectes bruns qui fuient la lumière dans la cuisine, derrière le frigo ou sous l'évier." },
  { icon: BedDouble, title: "Punaises de lit", text: "des piqûres en ligne au réveil, de petits points noirs sur le matelas ou le sommier." },
  { icon: Leaf, title: "Punaises des champs", text: "la punaise diabolique et ses cousines entrent à l'automne pour passer l'hiver derrière les volets et dans les combles." },
  { icon: Bug, title: "Fourmis", text: "une file qui traverse la cuisine, des fourmis dans les placards, sous la terrasse ou dans un mur." },
  { icon: Utensils, title: "Mouches", text: "en cuisine, dans un local poubelles ou une étable : elles reviennent tant que l'endroit où elles pondent n'est pas trouvé." },
  { icon: PawPrint, title: "Puces", text: "des piqûres aux chevilles, souvent après le départ d'un animal ou en rentrant dans une maison restée fermée." },
  { icon: Wheat, title: "Tribolium, charançons, mites alimentaires", text: "les insectes de la farine, des céréales et des aliments secs, dans un placard comme dans un fournil ou un silo." },
  { icon: Droplets, title: "Poissons d'argent", text: "de petits insectes argentés qui filent dans la salle de bain ou la cave, là où c'est humide." },
  { icon: Shirt, title: "Mites des vêtements", text: "des trous dans la laine, les tapis ou les tissus rangés depuis longtemps." },
];

const KNOWN_LINKS = [
  { label: "Cafards et blattes", to: "/cafards-blattes" },
  { label: "Punaises de lit", to: "/punaises-de-lit" },
  { label: "Guêpes et frelons", to: "/guepes-frelons" },
];

const WHY_PRO = [
  { icon: SprayCan, title: "Des produits professionnels", text: "titulaire du Certibiocide, j'utilise des produits qu'on ne trouve pas en magasin, à la bonne dose et au bon endroit." },
  { icon: Search, title: "Le bon insecte", text: "si l'insecte est mal identifié, le traitement tombe à côté. C'est la première chose que je vérifie." },
  { icon: Target, title: "La source, pas seulement ce qu'on voit", text: "un nid dans un mur, un paquet de farine, un tapis : tant que la source reste, les insectes reviennent." },
  { icon: ClipboardCheck, title: "Un suivi", text: "je repasse quand des œufs peuvent éclore, et je vous dis quoi changer pour que ça ne recommence pas." },
];

const PLACES = [
  { icon: Home, title: "Une maison", text: "caves, combles, vide sanitaire et abords : je cherche par où les insectes entrent, pas seulement où on les voit." },
  { icon: Building2, title: "Un appartement", text: "dans un immeuble, les insectes passent d'un logement à l'autre par les gaines : il faut souvent prévenir le syndic ou le bailleur." },
  { icon: KeyRound, title: "Vous êtes locataire", text: "prévenez votre propriétaire ou votre agence par écrit, sans attendre. Le logement loué doit être exempt de nuisibles." },
  { icon: Store, title: "Un commerce ou un restaurant", text: "à des horaires qui ne gênent pas votre activité, avec un compte rendu écrit après le passage." },
  { icon: Warehouse, title: "Un entrepôt ou un silo", text: "les insectes des denrées passent d'un lot à l'autre : on traite les zones de stockage, puis on surveille." },
  { icon: Tractor, title: "Une ferme ou une étable", text: "les mouches autour des animaux, les insectes dans les réserves de grain et de farine." },
];

const TOWNS = [
  { icon: Landmark, title: "Désinsectisation à Chaumont", text: "je suis installé à quelques minutes. Au Cavalier et à La Rochotte, les blattes passent d'un appartement à l'autre par les gaines ; dans le centre ancien, ce sont plutôt les caves et les vieilles canalisations." },
  { icon: Castle, title: "Désinsectisation à Langres", text: "les maisons anciennes et leurs caves voûtées, fraîches et humides, attirent la blatte orientale et les poissons d'argent. À l'automne, les punaises des champs cherchent les combles et les volets." },
  { icon: Building2, title: "Désinsectisation à Saint-Dizier", text: "au Vert-Bois, il faut souvent traiter avec les voisins et le bailleur. Dans les entrepôts et les zones d'activités, ce sont plutôt les mouches et les insectes des denrées." },
];

const TOWN_LINKS = [
  { label: "Désinsectisation Chaumont", to: "/desinsectisation-chaumont" },
  { label: "Désinsectisation Langres", to: "/desinsectisation-langres" },
  { label: "Désinsectisation Saint-Dizier", to: "/desinsectisation-saint-dizier" },
];

const STEPS: ServiceStep[] = [
  { step: 1, icon: Phone, title: "Votre appel", text: "Vous me dites ce que vous voyez, où et depuis quand. Une photo m'aide beaucoup." },
  { step: 2, icon: Search, title: "L'identification", text: "Sur place, je confirme l'insecte et je cherche d'où il vient : un nid, un paquet, un tapis, une fissure." },
  { step: 3, icon: FileText, title: "Le devis", text: "Vous connaissez le prix et le nombre de passages avant de vous engager." },
  { step: 4, icon: SprayCan, title: "Le traitement", text: "Appât, gel, pulvérisation localisée ou nébulisation : le produit est choisi selon l'insecte et le lieu." },
  { step: 5, icon: ClipboardCheck, title: "Le contrôle", text: "Je repasse quand des œufs ou des larves peuvent éclore après le traitement." },
];

const PRICE_FACTORS = [
  { title: "L'insecte", text: "certains se règlent en un passage, d'autres pondent des œufs protégés qui demandent un second traitement." },
  { title: "La surface", text: "une cuisine, une maison entière, un fournil ou un entrepôt." },
  { title: "La source", text: "un nid accessible ou un paquet à jeter, ce n'est pas un nid caché dans un mur." },
  { title: "Le suivi", text: "un passage ponctuel chez un particulier, ou des visites régulières pour un professionnel." },
];

const SIGNS = [
  { title: "Des petites bêtes dans la farine ou les pâtes", text: "tribolium, charançons ou mites alimentaires. Jetez le paquet et regardez ceux d'à côté." },
  { title: "Des piqûres aux chevilles", text: "souvent des puces, surtout s'il y a ou s'il y a eu un chien ou un chat." },
  { title: "Des piqûres en ligne au réveil", text: "plutôt des punaises de lit, qui ont leur propre traitement." },
  { title: "Une file de fourmis", text: "elles suivent une piste jusqu'à la nourriture. Le nid est souvent dehors, sous une dalle ou dans un mur." },
  { title: "Des insectes plats qui sentent fort quand on les écrase", text: "des punaises des champs, surtout de septembre à novembre." },
  { title: "Des insectes bruns qui fuient la lumière la nuit", text: "des cafards ou des blattes, presque toujours près de la cuisine." },
  { title: "Des petits insectes argentés", text: "des poissons d'argent, signe d'une pièce trop humide." },
  { title: "Des trous dans les lainages", text: "des mites des vêtements, dont les larves mangent la laine." },
];

const MISTAKES = [
  { icon: SprayCan, title: "Vider une bombe insecticide", text: "elle tue les insectes visibles, pas le nid. Certaines fourmis se dispersent même et font de nouveaux nids." },
  { icon: Leaf, title: "Écraser les punaises des champs", text: "elles dégagent une odeur forte et tenace. Mieux vaut les aspirer et vider le sac dehors." },
  { icon: Package, title: "Garder un paquet entamé", text: "un seul paquet de farine touché suffit à contaminer tout le placard." },
  { icon: Hourglass, title: "Attendre que ça passe", text: "les puces et les mites pondent vite : plus on attend, plus le traitement est long." },
];

const PREPARE = [
  { text: "N'utilisez pas d'insecticide du commerce les jours d'avant : il peut faire fuir les insectes loin des appâts." },
  { text: "Dégagez l'accès aux plinthes, sous l'évier et derrière les meubles concernés." },
  { text: "Rangez la nourriture dans des boîtes fermées et jetez les paquets touchés." },
  { text: "Pour les puces, passez l'aspirateur partout et faites traiter votre animal en même temps, sinon elles reviennent avec lui." },
  { text: "Signalez la présence d'enfants, de femmes enceintes, d'animaux ou d'un aquarium." },
];

const PREVENTION = [
  { text: "Rangez farine, céréales et croquettes dans des boîtes hermétiques." },
  { text: "Réparez les fuites et aérez les pièces humides." },
  { text: "Bouchez les fissures, les passages de tuyaux et le tour des fenêtres." },
  { text: "Fermez les poubelles et sortez-les souvent, surtout l'été." },
  { text: "Vérifiez les cartons, les meubles et les vêtements d'occasion avant de les rentrer." },
];

const FAQ_ITEMS = [
  {
    question: "Quel est le prix d'une désinsectisation ?",
    answer:
      "Il dépend de l'insecte, de la surface, de l'accès à la source et du nombre de passages. Après avoir vu la situation, je vous donne un devis gratuit avec le prix exact. Pour un nid de guêpes, le prix est connu d'avance : à partir de 80 €, et 110 € pour un frelon asiatique.",
  },
  {
    question: "Combien coûte une désinsectisation contre les cafards, les puces ou les fourmis ?",
    answer:
      "Chaque insecte demande un travail différent. Les fourmis se règlent souvent en un passage suivi d'un contrôle, alors que les cafards et les puces demandent en général un second passage pour les œufs. Le prix exact est dans le devis gratuit, établi après avoir vu la situation. Pour les punaises de lit, les prix sont détaillés sur leur page.",
  },
  {
    question: "Comment choisir une entreprise de désinsectisation ?",
    answer:
      "Vérifiez qu'elle est titulaire du Certibiocide, obligatoire pour les professionnels qui appliquent ces produits. Demandez un devis écrit avant toute intervention, avec le traitement prévu, le nombre de passages et les précautions à prendre. Méfiez-vous du démarchage et des prix qui changent une fois sur place.",
  },
  {
    question: "Je suis locataire : qui paie la désinsectisation ?",
    answer:
      "Le propriétaire doit louer un logement exempt de nuisibles. Si les insectes apparaissent en cours de bail, tout dépend de leur origine. Prévenez votre propriétaire ou votre agence par écrit dès que possible, et en cas de désaccord, renseignez-vous auprès de l'ADIL.",
  },
  {
    question: "Quels insectes traitez-vous ?",
    answer:
      "Tous ceux qu'on trouve dans une maison, un commerce ou un bâtiment agricole : fourmis, mouches, puces, tribolium et autres insectes des farines, mites, poissons d'argent, punaises des champs, cafards, punaises de lit, guêpes et frelons.",
  },
  {
    question: "Faut-il quitter le logement pendant le traitement ?",
    answer:
      "Avec un appât ou un gel, en général non. Pour une pulvérisation ou une nébulisation, je vous dis à l'avance combien de temps la pièce doit rester vide et quelles précautions prendre.",
  },
  {
    question: "Les produits sont-ils sans danger pour les enfants et les animaux ?",
    answer:
      "Je choisis le produit et l'endroit où je le pose en fonction de qui vit chez vous. Dites-moi dès l'appel s'il y a des enfants, une femme enceinte, des animaux ou un aquarium : vous recevez les consignes à suivre avant le traitement.",
  },
  {
    question: "Combien de passages faut-il ?",
    answer:
      "Ça dépend de l'insecte. Une colonie de fourmis peut se régler en un passage suivi d'un contrôle. Les puces, les blattes ou les mites pondent des œufs qui éclosent après le traitement : un second passage est alors prévu. C'est écrit dans le devis.",
  },
  {
    question: "Intervenez-vous chez les professionnels ?",
    answer:
      "Oui : boulangeries, restaurants, commerces, entrepôts, exploitations agricoles et collectivités. Je peux passer à des horaires qui ne gênent pas votre activité et vous laisser un compte rendu écrit après chaque visite.",
  },
  {
    question: "Que faire en attendant votre passage ?",
    answer:
      "Prenez l'insecte en photo, ou gardez-en un dans un bocal fermé. Rangez la nourriture, jetez les paquets touchés et évitez les bombes insecticides : elles compliquent souvent le traitement.",
  },
  {
    question: "Dans quelles communes intervenez-vous ?",
    answer:
      "Partout en Haute-Marne : Chaumont, Langres, Saint-Dizier, Nogent, Joinville, Wassy, Bourbonne-les-Bains, Montier-en-Der, Chalindrey et les villages autour, ainsi que vers Bar-sur-Aube, Troyes, Vitry-le-François et Neufchâteau. Joignable 7j/7, de 7h à 23h, au 07 65 25 67 92.",
  },
];

const SERVICE_LINKS = [
  { label: "Cafards et blattes", to: "/cafards-blattes" },
  { label: "Punaises de lit", to: "/punaises-de-lit" },
  { label: "Guêpes et frelons", to: "/guepes-frelons" },
  { label: "Restaurants et boulangeries", to: "/deratisation-restaurants" },
  { label: "Entreprises et entrepôts", to: "/deratisation-entreprises" },
  { label: "Agricole et viticole", to: "/deratisation-agricole" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    LOCAL_BUSINESS,
    {
      "@type": "Service",
      url: URL,
      name: "Désinsectisation en Haute-Marne (52)",
      serviceType: "Désinsectisation",
      description: DESCRIPTION,
      provider: { "@id": LOCAL_BUSINESS["@id"] },
      areaServed: LOCAL_BUSINESS.areaServed,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://gf-nuisibles.fr/" },
        { "@type": "ListItem", position: 2, name: "Nos services", item: "https://gf-nuisibles.fr/#services" },
        { "@type": "ListItem", position: 3, name: "Désinsectisation", item: URL },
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

const Desinsectisation = () => (
  <>
    <SEO title={TITLE} description={DESCRIPTION} path="/desinsectisation" />
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
    <Navbar />

    <ServiceHero
      breadcrumbs={breadcrumbsFrom(jsonLd)}
      eyebrow="Désinsectiseur professionnel, chez vous ou au travail"
      title="Désinsectisation en Haute-Marne (52)"
      text="Cafards dans la cuisine, punaises de lit dans la chambre, fourmis, puces ou mouches ? Une bombe insecticide tue ceux qu'on voit, pas le nid. Je trouve d'où viennent les insectes et je les traite à la source, chez vous comme au travail, partout en Haute-Marne."
      highlight="Titulaire du Certibiocide : des produits professionnels, posés là où il faut"
      signsLabel="Vous ne savez pas quel insecte c'est ? Voir les signes"
      image={heroImage}
      imageAlt="Mouche domestique en gros plan, posée sur une surface grise"
      imageClassName="max-lg:brightness-75"
      icon={Bug}
    />

    <main>
      <Section
        muted
        title="Quels insectes je traite en Haute-Marne ?"
        intro="Tous ceux qu'on trouve dans une maison, un commerce ou un bâtiment agricole, des cafards aux punaises de lit en passant par les fourmis."
      >
        <p className="mb-4 font-semibold text-primary">Vous savez déjà ce que c'est ? Allez directement à la bonne page :</p>
        <CityPills links={KNOWN_LINKS} />
        <div className="mt-10">
          <CardGrid items={INSECTS} columns="lg:grid-cols-3" />
        </div>
      </Section>

      <Section title="Comment se passe une désinsectisation ?" intro="Un traitement contre les insectes réussi dépend d'abord du bon insecte : tout commence par l'identification.">
        <StepRow steps={STEPS} />
        <div className="mt-8">
          <Callout icon={Info} title="Pas sûr de ce que c'est ?">
            Prenez l'insecte en photo de près, ou gardez-en un dans un bocal fermé. Une fourmi, une mite alimentaire et une punaise ne se traitent pas du tout de la même façon.
          </Callout>
        </div>
      </Section>

      <Section
        muted
        title="Pourquoi faire appel à un désinsectiseur professionnel ?"
        intro="Une bombe ou un produit du commerce soulage un temps. Une entreprise de désinsectisation s'attaque à la cause : c'est ce qui fait la différence avec un traitement professionnel."
      >
        <CardGrid items={WHY_PRO} />
      </Section>

      <Section title="Quel est le prix d'une désinsectisation ?">
        <p className="mb-10 max-w-3xl text-lg leading-relaxed text-foreground/80">
          <strong className="text-primary">Il n'y a pas de tarif unique.</strong> Une file de fourmis dans une cuisine et un fournil envahi par le tribolium n'ont rien à voir. Le devis est gratuit et vous donne le prix exact.
        </p>
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <CheckList items={PRICE_FACTORS} />
          <Callout icon={FileText} title="Un devis gratuit, avant de vous engager">
            Il précise l'insecte traité, le produit, le nombre de passages et ce qui est compris. Pour un nid de guêpes, le prix est connu d'avance : à partir de 80 €, et 110 € pour un frelon asiatique.
          </Callout>
        </div>
      </Section>

      <CallBand
        title="Des insectes chez vous ou au travail ?"
        text="Décrivez-moi ce que vous voyez, ou envoyez une photo : on regarde ensemble ce qu'il faut faire."
        contactLabel="Devis gratuit"
      />

      <Section
        muted
        title="Désinsectisation de maison, d'appartement ou de local professionnel"
        intro="Le traitement s'adapte au lieu, et à ceux qui y vivent ou y travaillent."
      >
        <PlaceGrid items={PLACES} />
      </Section>

      <Section title="Boulangeries, restaurants, entrepôts et fermes">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Dans un fournil, un silo ou un entrepôt, ce sont surtout les insectes des denrées : <strong className="text-primary">tribolium, charançons et mites alimentaires</strong>. Ils s'installent dans la farine et les céréales, puis passent d'un sac à l'autre.
            </p>
            <p>
              En cuisine, ce sont plutôt les blattes et les mouches, qui posent problème lors d'un contrôle sanitaire. Un suivi avec des passages réguliers et un compte rendu écrit s'intègre à votre plan de maîtrise sanitaire (HACCP).
            </p>
            <p>
              Dans les étables et les bâtiments d'élevage, ce sont les mouches. Voyez aussi les pages{" "}
              <Link to="/deratisation-restaurants" className={textLink}>restaurants et boulangeries</Link>,{" "}
              <Link to="/deratisation-entreprises" className={textLink}>entreprises et entrepôts</Link> et{" "}
              <Link to="/deratisation-agricole" className={textLink}>agricole et viticole</Link>.
            </p>
          </div>
          <img src={triboliumImage} alt="Tribolium, petit coléoptère brun-rouge qui vit dans la farine" loading="lazy" className={photoClass} />
        </div>
      </Section>

      <Section muted title="Punaises des champs : pourquoi elles entrent à l'automne">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <img src={stinkBugImage} alt="Punaise diabolique, brune et marbrée, posée sur une pomme" loading="lazy" className={photoClass} />
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              De septembre à novembre, les punaises des champs et la punaise diabolique cherchent un abri pour l'hiver. Elles se glissent sous les volets, dans les coffres de volets roulants, les combles et autour des fenêtres, parfois par dizaines.
            </p>
            <p>
              Elles ne piquent pas et ne se reproduisent pas dans la maison, mais elles sentent mauvais et reviennent chaque année au même endroit.
            </p>
            <p>
              <strong className="text-primary">Le plus efficace :</strong> fermer les passages et traiter les points d'entrée avant leur arrivée, à la fin de l'été.
            </p>
          </div>
        </div>
      </Section>

      <section className="section-padding bg-secondary">
        <div className="container-narrow space-y-6">
          <GuideBlock
            id="reconnaitre"
            title="Quel insecte avez-vous ? Les signes qui aident"
            intro="Ce que vous remarquez en premier suffit souvent à orienter le diagnostic."
            summary="Voir les signes"
            open
          >
            <div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
              <CheckList items={SIGNS} />
              <img src={antsImage} alt="Colonie de fourmis rassemblée sur une dalle en béton" loading="lazy" className={photoClass} />
            </div>
          </GuideBlock>
          <GuideBlock title="Les erreurs à éviter" intro="Elles partent d'une bonne intention, mais rendent souvent le traitement plus long." summary="Voir les erreurs les plus courantes">
            <CardGrid items={MISTAKES} />
          </GuideBlock>
          <GuideBlock title="Comment préparer mon passage ?" intro="Quelques gestes simples aident le traitement à bien fonctionner." summary="Voir comment préparer le passage">
            <CheckList items={PREPARE} />
          </GuideBlock>
          <GuideBlock title="Éviter que les insectes reviennent" intro="Les bons réflexes à garder après le traitement." summary="Voir les conseils">
            <CheckList items={PREVENTION} />
          </GuideBlock>
        </div>
      </section>

      <Section title="Questions fréquentes sur la désinsectisation">
        <FaqList items={FAQ_ITEMS} />
      </Section>

      <Section
        muted
        title="Désinsectisation à Chaumont, Langres, Saint-Dizier et dans toute la Haute-Marne"
        intro="Désinsectiseur basé aux portes de Chaumont, à Semoutiers-Montsaon, je me déplace dans toutes les communes du département."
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
          <Link to="/deratisation" className={textLink}>dératisation en Haute-Marne</Link>, le{" "}
          <Link to="/depigeonnage" className={textLink}>dépigeonnage</Link>, les{" "}
          <Link to="/chenilles-processionnaires" className={textLink}>chenilles processionnaires</Link> ou le{" "}
          <Link to="/taupes" className={textLink}>piégeage des taupes</Link>.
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

export default Desinsectisation;
