import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Shield, Users, MapPin, Clock, Award } from "lucide-react";
import stationImage from "@/assets/poste-appat-mur-pierre.jpg";
import { LOCAL_BUSINESS } from "@/data/business";

const APropos = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://gf-nuisibles.fr/a-propos#aboutpage",
        url: "https://gf-nuisibles.fr/a-propos",
        name: "À Propos de GF Nuisibles | Expert Local contre les nuisibles",
        description:
          "Découvrez GF Nuisibles, votre expert local de gestion des nuisibles en Haute-Marne et communes limitrophes pour les professionnels ou particuliers",
        isPartOf: { "@id": "https://gf-nuisibles.fr/#organization" },
        about: { "@id": "https://gf-nuisibles.fr/#organization" },
      },
      LOCAL_BUSINESS,
    ],
  };

  return (
    <>
      <Helmet>
        <title>À Propos de GF Nuisibles | Expert Local contre les nuisibles</title>
        <meta
          name="description"
          content="Découvrez GF Nuisibles, votre expert local de gestion des nuisibles en Haute-Marne et communes limitrophes pour les professionnels ou particuliers"
        />
        <link rel="canonical" href="https://gf-nuisibles.fr/a-propos" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <Navbar />
      <section className="bg-primary pb-16 pt-32">
        <div className="container-narrow px-4">
          <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="mb-4 font-heading text-4xl font-extrabold text-primary-foreground md:text-5xl">
              À propos de GF Nuisibles
            </h1>
            <p className="max-w-xl text-lg text-primary-foreground/70">
              Votre expert en lutte contre les nuisibles en Haute-Marne (52)
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h2 className="font-heading text-2xl font-bold text-primary">Qui se cache derrière GF Nuisibles ?</h2>
            <p className="leading-relaxed text-muted-foreground">
              Je m'appelle <strong>Lucas Graja</strong>, et c'est moi qui réponds au téléphone et qui viens chez vous.
              J'ai lancé <strong>GF Nuisibles</strong> en avril 2022 avec une idée simple :
              mettre une longue expérience du terrain au service des habitants de notre région. Basé à{" "}
              <strong>Semoutiers-Montsaon (52)</strong>, je ne suis pas une franchise nationale anonyme, mais un artisan local qui
              a fait de la lutte contre les nuisibles son métier et sa passion.
            </p>

            <h3 className="font-heading text-xl font-semibold text-primary">
              Bien plus qu'un simple applicateur : une expertise complète
            </h3>
            <p className="leading-relaxed text-muted-foreground">
              Ce qui me distingue, c'est une approche globale du monde animal et de la régulation. Mon savoir-faire ne
              s'arrête pas à la chimie, il repose sur des compétences certifiées et une maîtrise technique rare :
            </p>
            <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
              <li>
                <strong>Titulaire du Certibiocide</strong> (certificat n° N0857 93) : pour l'utilisation responsable et
                sécurisée des traitements professionnels.
              </li>
              <li>
                <strong>Piégeur agréé</strong> : Détenteur de l'agrément de piégeur et du certificat de capacité, je
                maîtrise les méthodes de capture traditionnelles et réglementées, utiles pour le{" "}
                <Link to="/taupes" className="font-semibold text-primary underline underline-offset-4 hover:text-accent">piégeage des taupes</Link>.
              </li>
              <li>
                <strong>Fauconnier</strong> : Cette spécialité me permet d'avoir une vision unique sur le
                comportement des volatiles et des prédateurs, offrant des solutions alternatives et expertes pour le{" "}
                <Link to="/depigeonnage" className="font-semibold text-primary underline underline-offset-4 hover:text-accent">dépigeonnage en Haute-Marne</Link>.
              </li>
            </ul>

            <h3 className="font-heading text-xl font-semibold text-primary">
              Une réactivité à toute épreuve, partout en Haute-Marne
            </h3>
            <p className="leading-relaxed text-muted-foreground">
              Parce qu'un problème de nuisibles n'attend pas, j'interviens dans toute la <strong>Haute-Marne</strong> depuis
              mon siège de <strong>Semoutiers-Montsaon</strong>, ainsi que dans les communes proches des départements voisins.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Que vous soyez à <strong>Chaumont</strong>, <strong>Saint-Dizier</strong> ou <strong>Langres</strong>, ou
              plus loin vers <strong>Bar-sur-Aube</strong>, <strong>Neufchâteau</strong> ou{" "}
              <strong>Bar-le-Duc</strong>, je me déplace rapidement chez les particuliers comme chez les professionnels
              (commerces, industries, collectivités). Pour un chantier professionnel plus éloigné, appelez-moi.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              J'interviens notamment comme{" "}
              <Link to="/deratisation" className="font-semibold text-primary underline underline-offset-4 hover:text-accent">
                dératiseur en Haute-Marne
              </Link>
              , contre les rats et les souris, pour le{" "}
              <Link to="/cafards-blattes" className="font-semibold text-primary underline underline-offset-4 hover:text-accent">
                traitement des cafards et blattes
              </Link>
              , ainsi que pour la{" "}
              <Link to="/guepes-frelons" className="font-semibold text-primary underline underline-offset-4 hover:text-accent">
                destruction de nids de guêpes et de frelons
              </Link>
              .
            </p>
          </motion.div>

          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center"
          >
            <img
              src={stationImage}
              alt="Poste d'appâtage posé au pied d'un mur en pierre lors d'une intervention"
              className="w-full rounded-xl shadow-lg object-cover"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      <section className="bg-secondary section-padding">
        <div className="container-narrow">
          <motion.h2
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 text-center font-heading text-3xl font-bold text-primary"
          >
            Pourquoi choisir GF Nuisibles ?
          </motion.h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <MapPin className="h-8 w-8" />,
                title: "Proximité locale",
                desc: "Partout en Haute-Marne et dans les communes proches des départements voisins.",
              },
              {
                icon: <Clock className="h-8 w-8" />,
                title: "Réactivité immédiate",
                desc: "Intervention rapide 7j/7, de 7h à 23h, week-ends compris. Votre sécurité n'attend pas.",
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "Titulaire du Certibiocide",
                desc: "Je suis certifié (n° N0857 93) et j'utilise uniquement des produits professionnels autorisés. Je suis aussi piégeur agréé et fauconnier.",
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Particuliers & Professionnels",
                desc: "J'accompagne les particuliers, les syndics de copropriété, les restaurants, les hôtels et les collectivités.",
              },
              {
                icon: <Award className="h-8 w-8" />,
                title: "Un suivi après l'intervention",
                desc: "Je repasse contrôler quand c'est prévu au devis, et j'ajuste le traitement si besoin.",
              },
              {
                icon: <MapPin className="h-8 w-8" />,
                title: "Devis gratuit",
                desc: "Vous connaissez le prix avant toute intervention. Contactez-moi pour une évaluation précise de votre situation.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-xl bg-background p-6 shadow-sm"
              >
                <div className="mb-3 text-accent">{item.icon}</div>
                <h3 className="mb-2 font-heading text-lg font-bold text-primary">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow text-center">
          <motion.div initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="mb-4 font-heading text-3xl font-bold text-primary">Mes services en Haute-Marne</h2>
            <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
              Que vous soyez confronté à une invasion de rats à Chaumont, un nid de frelons à Langres ou des pigeons à
              Saint-Dizier, GF Nuisibles dispose de l'expertise et des équipements adaptés pour résoudre votre problème
              durablement.
            </p>
            <a
              href="tel:0765256792"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-4 font-heading font-bold text-accent-foreground transition-colors hover:bg-orange-hover"
            >
              Appelez-moi : 07 65 25 67 92
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default APropos;
