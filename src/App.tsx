import { retiredServiceRedirects } from "@/data/retiredServiceRedirects";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import FloatingCallButton from "@/components/FloatingCallButton";
import CookieConsent from "@/components/CookieConsent";
import Index from "./pages/Index.tsx";
import GuepesFrelons from "./pages/GuepesFrelons.tsx";
import Taupes from "./pages/Taupes.tsx";
import CafardsBlattes from "./pages/CafardsBlattes.tsx";
import Desinsectisation from "./pages/Desinsectisation.tsx";
import ChenillesProcessionnaires from "./pages/ChenillesProcessionnaires.tsx";
import ChenillesProcessionnairesChaumont from "./pages/ChenillesProcessionnairesChaumont.tsx";
import ChenillesProcessionnairesLangres from "./pages/ChenillesProcessionnairesLangres.tsx";
import ChenillesProcessionnairesSaintDizier from "./pages/ChenillesProcessionnairesSaintDizier.tsx";
import DesinsectisationChaumont from "./pages/DesinsectisationChaumont.tsx";
import DesinsectisationLangres from "./pages/DesinsectisationLangres.tsx";
import DesinsectisationSaintDizier from "./pages/DesinsectisationSaintDizier.tsx";
import PunaisesDeLit from "./pages/PunaisesDeLit.tsx";
import DeratisationProfessionnels from "./pages/DeratisationProfessionnels.tsx";
import DeratisationRestaurants from "./pages/DeratisationRestaurants.tsx";
import DeratisationCollectivites from "./pages/DeratisationCollectivites.tsx";
import DeratisationCoproprietes from "./pages/DeratisationCoproprietes.tsx";
import DeratisationEntreprises from "./pages/DeratisationEntreprises.tsx";
import DeratisationAgricole from "./pages/DeratisationAgricole.tsx";
import PunaisesDeLitBourbonne from "./pages/PunaisesDeLitBourbonne.tsx";
import PunaisesDeLitJoinville from "./pages/PunaisesDeLitJoinville.tsx";
import PunaisesDeLitSaintDizier from "./pages/PunaisesDeLitSaintDizier.tsx";
import PunaisesDeLitLangres from "./pages/PunaisesDeLitLangres.tsx";
import PunaisesDeLitChaumont from "./pages/PunaisesDeLitChaumont.tsx";
import CafardsBlattesChaumont from "./pages/CafardsBlattesChaumont.tsx";
import CafardsBlattesSaintDizier from "./pages/CafardsBlattesSaintDizier.tsx";
import CafardsBlattesLangres from "./pages/CafardsBlattesLangres.tsx";
import CafardsBlattesJoinville from "./pages/CafardsBlattesJoinville.tsx";
import CafardsBlattesNogent from "./pages/CafardsBlattesNogent.tsx";
import CafardsBlattesBourbonneLesBains from "./pages/CafardsBlattesBourbonneLesBains.tsx";
import CafardsBlattesBarSurAube from "./pages/CafardsBlattesBarSurAube.tsx";
import Depigeonnisation from "./pages/Depigeonnage.tsx";
import Deratisation from "./pages/Deratisation.tsx";
import Esod from "./pages/Esod.tsx";
import Contact from "./pages/Contact.tsx";
import MentionsLegales from "./pages/MentionsLegales.tsx";
import APropos from "./pages/APropos.tsx";
import NotFound from "./pages/NotFound.tsx";
import PlanduSite from "./pages/PlanduSite.tsx";
import ZoneIntervention from "./pages/ZoneIntervention.tsx";
import DeratisationChaumont from "./pages/DeratisationChaumont.tsx";
import GuepesFrelonsChaumont from "./pages/GuepesFrelonsChaumont.tsx";
import DepigeonnisationChaumont from "./pages/DepigeonnisationChaumont.tsx";
import TaupesChaumont from "./pages/TaupesChaumont.tsx";
import DeratisationLangres from "./pages/DeratisationLangres.tsx";
import GuepesFrelonsLangres from "./pages/GuepesFrelonsLangres.tsx";
import DepigeonnisationLangres from "./pages/DepigeonnisationLangres.tsx";
import TaupesLangres from "./pages/TaupesLangres.tsx";
import DeratisationNogent from "./pages/DeratisationNogent.tsx";
import GuepesFrelonsNogent from "./pages/GuepesFrelonsNogent.tsx";
import DepigeonnisationNogent from "./pages/DepigeonnisationNogent.tsx";
import TaupesNogent from "./pages/TaupesNogent.tsx";
import DeratisationSaintDizier from "./pages/DeratisationSaintDizier.tsx";
import GuepesFrelonsSaintDizier from "./pages/GuepesFrelonsSaintDizier.tsx";
import DepigeonnisationSaintDizier from "./pages/DepigeonnisationSaintDizier.tsx";
import TaupesSaintDizier from "./pages/TaupesSaintDizier.tsx";
import DeratisationJoinville from "./pages/DeratisationJoinville.tsx";
import GuepesFrelonsJoinville from "./pages/GuepesFrelonsJoinville.tsx";
import DepigeonnisationJoinville from "./pages/DepigeonnisationJoinville.tsx";
import TaupesJoinville from "./pages/TaupesJoinville.tsx";

// Wassy
import DeratisationWassy from "./pages/DeratisationWassy.tsx";
import GuepesFrelonsWassy from "./pages/GuepesFrelonsWassy.tsx";
import DepigeonnisationWassy from "./pages/DepigeonnisationWassy.tsx";
import TaupesWassy from "./pages/TaupesWassy.tsx";

// Bourbonne-les-Bains
import DeratisationBourbonne from "./pages/DeratisationBourbonne.tsx";
import GuepesFrelonsBourbonne from "./pages/GuepesFrelonsBourbonne.tsx";
import DepigeonnisationBourbonne from "./pages/DepigeonnisationBourbonne.tsx";
import TaupesBourbonne from "./pages/TaupesBourbonne.tsx";

// Bologne
import DeratisationBologne from "./pages/DeratisationBologne.tsx";
import GuepesFrelonsBologne from "./pages/GuepesFrelonsBologne.tsx";
import TaupesBologne from "./pages/TaupesBologne.tsx";

// Montier-en-Der
import DeratisationMontierEnDer from "./pages/DeratisationMontierEnDer.tsx";
import GuepesFrelonsMontierEnDer from "./pages/GuepesFrelonsMontierEnDer.tsx";
import DepigeonnisationMontierEnDer from "./pages/DepigeonnisationMontierEnDer.tsx";
import TaupesMontierEnDer from "./pages/TaupesMontierEnDer.tsx";

// Chalindrey
import DeratisationChalindrey from "./pages/DeratisationChalindrey.tsx";
import GuepesFrelonsChalindrey from "./pages/GuepesFrelonsChalindrey.tsx";
import DepigeonnisationChalindrey from "./pages/DepigeonnisationChalindrey.tsx";
import TaupesChalindrey from "./pages/TaupesChalindrey.tsx";

// Froncles
import DeratisationFroncles from "./pages/DeratisationFroncles.tsx";
import GuepesFrelonsFroncles from "./pages/GuepesFrelonsFroncles.tsx";
import TaupesFroncles from "./pages/TaupesFroncles.tsx";

// Châteauvillain
import DeratisationChateauvillain from "./pages/DeratisationChateauvillain.tsx";
import GuepesFrelonsChateauvillain from "./pages/GuepesFrelonsChateauvillain.tsx";
import TaupesChateauvillain from "./pages/TaupesChateauvillain.tsx";

// Arc-en-Barrois
import DeratisationArcEnBarrois from "./pages/DeratisationArcEnBarrois.tsx";
import GuepesFrelonsArcEnBarrois from "./pages/GuepesFrelonsArcEnBarrois.tsx";
import TaupesArcEnBarrois from "./pages/TaupesArcEnBarrois.tsx";

// Semoutiers-Montsaon
import DeratisationSemoutiersMontsaon from "./pages/DeratisationSemoutiersMontsaon.tsx";
import GuepesFrelonsSemoutiersMontsaon from "./pages/GuepesFrelonsSemoutiersMontsaon.tsx";
import TaupesSemoutiersMontsaon from "./pages/TaupesSemoutiersMontsaon.tsx";

// Troyes (Aube 10) — Dératisation + Dépigeonnisation uniquement
import DeratisationTroyes from "./pages/DeratisationTroyes.tsx";
import DepigeonnisationTroyes from "./pages/DepigeonnisationTroyes.tsx";

// Bar-sur-Aube (Aube 10) — Tous les services
import DeratisationBarSurAube from "./pages/DeratisationBarSurAube.tsx";
import GuepesFrelonsBarSurAube from "./pages/GuepesFrelonsBarSurAube.tsx";
import DepigeonnisationBarSurAube from "./pages/DepigeonnisationBarSurAube.tsx";
import TaupesBarSurAube from "./pages/TaupesBarSurAube.tsx";

// Vitry-le-François (Marne 51) — Dépigeonnisation uniquement
import DepigeonnisationVitryLeFrancois from "./pages/DepigeonnisationVitryLeFrancois.tsx";

// Neufchâteau (Vosges 88) — Dératisation + Dépigeonnisation
import DeratisationNeufchateau from "./pages/DeratisationNeufchateau.tsx";
import DepigeonnisationNeufchateau from "./pages/DepigeonnisationNeufchateau.tsx";

// Élimination Pigeons — Pages villes (particuliers)

const queryClient = new QueryClient();

interface AppProps {
  /** Router component — BrowserRouter in the browser, StaticRouter during prerender. */
  Router?: React.ComponentType<any>;
  routerProps?: Record<string, unknown>;
}

const App = ({ Router = BrowserRouter, routerProps = {} }: AppProps) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Router {...routerProps}>
        <Routes>
          {Object.entries(retiredServiceRedirects).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="/" element={<Index />} />
          <Route path="/guepes-frelons" element={<GuepesFrelons />} />

          <Route path="/taupes" element={<Taupes />} />
          <Route path="/cafards-blattes" element={<CafardsBlattes />} />
          <Route path="/desinsectisation" element={<Desinsectisation />} />
          <Route path="/chenilles-processionnaires" element={<ChenillesProcessionnaires />} />
          <Route path="/chenilles-processionnaires-chaumont" element={<ChenillesProcessionnairesChaumont />} />
          <Route path="/chenilles-processionnaires-langres" element={<ChenillesProcessionnairesLangres />} />
          <Route path="/chenilles-processionnaires-saint-dizier" element={<ChenillesProcessionnairesSaintDizier />} />
          <Route path="/desinsectisation-chaumont" element={<DesinsectisationChaumont />} />
          <Route path="/desinsectisation-langres" element={<DesinsectisationLangres />} />
          <Route path="/desinsectisation-saint-dizier" element={<DesinsectisationSaintDizier />} />
          <Route path="/punaises-de-lit" element={<PunaisesDeLit />} />
          <Route path="/deratisation-professionnels" element={<DeratisationProfessionnels />} />
          <Route path="/deratisation-restaurants" element={<DeratisationRestaurants />} />
          <Route path="/deratisation-collectivites" element={<DeratisationCollectivites />} />
          <Route path="/deratisation-coproprietes" element={<DeratisationCoproprietes />} />
          <Route path="/deratisation-entreprises" element={<DeratisationEntreprises />} />
          <Route path="/deratisation-agricole" element={<DeratisationAgricole />} />
          <Route path="/punaises-de-lit-bourbonne-les-bains" element={<PunaisesDeLitBourbonne />} />
          <Route path="/punaises-de-lit-joinville" element={<PunaisesDeLitJoinville />} />
          <Route path="/punaises-de-lit-saint-dizier" element={<PunaisesDeLitSaintDizier />} />
          <Route path="/punaises-de-lit-langres" element={<PunaisesDeLitLangres />} />
          <Route path="/punaises-de-lit-chaumont" element={<PunaisesDeLitChaumont />} />
          <Route path="/cafards-blattes-chaumont" element={<CafardsBlattesChaumont />} />
          <Route path="/cafards-blattes-saint-dizier" element={<CafardsBlattesSaintDizier />} />
          <Route path="/cafards-blattes-langres" element={<CafardsBlattesLangres />} />
          <Route path="/cafards-blattes-joinville" element={<CafardsBlattesJoinville />} />
          <Route path="/cafards-blattes-nogent" element={<CafardsBlattesNogent />} />
          <Route path="/cafards-blattes-bourbonne-les-bains" element={<CafardsBlattesBourbonneLesBains />} />
          <Route path="/cafards-blattes-bar-sur-aube" element={<CafardsBlattesBarSurAube />} />
          <Route path="/depigeonnage" element={<Depigeonnisation />} />
          <Route path="/deratisation" element={<Deratisation />} />
          {/* Chaumont — tous les services */}
          <Route path="/deratisation-chaumont" element={<DeratisationChaumont />} />
          <Route path="/guepes-frelons-chaumont" element={<GuepesFrelonsChaumont />} />

          <Route path="/depigeonnisation-chaumont" element={<DepigeonnisationChaumont />} />
          <Route path="/taupes-chaumont" element={<TaupesChaumont />} />
          {/* Langres — tous les services */}
          <Route path="/deratisation-langres" element={<DeratisationLangres />} />
          <Route path="/guepes-frelons-langres" element={<GuepesFrelonsLangres />} />

          <Route path="/depigeonnisation-langres" element={<DepigeonnisationLangres />} />
          <Route path="/taupes-langres" element={<TaupesLangres />} />
          {/* Nogent — tous les services */}
          <Route path="/deratisation-nogent" element={<DeratisationNogent />} />
          <Route path="/guepes-frelons-nogent" element={<GuepesFrelonsNogent />} />

          <Route path="/depigeonnisation-nogent" element={<DepigeonnisationNogent />} />
          <Route path="/taupes-nogent" element={<TaupesNogent />} />
          {/* Saint-Dizier — tous les services */}
          <Route path="/deratisation-saint-dizier" element={<DeratisationSaintDizier />} />
          <Route path="/guepes-frelons-saint-dizier" element={<GuepesFrelonsSaintDizier />} />

          <Route path="/depigeonnisation-saint-dizier" element={<DepigeonnisationSaintDizier />} />
          <Route path="/taupes-saint-dizier" element={<TaupesSaintDizier />} />
          {/* Joinville — tous les services */}
          <Route path="/deratisation-joinville" element={<DeratisationJoinville />} />
          <Route path="/guepes-frelons-joinville" element={<GuepesFrelonsJoinville />} />

          <Route path="/depigeonnisation-joinville" element={<DepigeonnisationJoinville />} />
          <Route path="/taupes-joinville" element={<TaupesJoinville />} />
          <Route path="/regulation-esod" element={<Esod />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/plan-du-site" element={<PlanduSite />} />
          <Route path="/zone-intervention" element={<ZoneIntervention />} />

          {/* Wassy — tous les services */}
          <Route path="/deratisation-wassy" element={<DeratisationWassy />} />
          <Route path="/guepes-frelons-wassy" element={<GuepesFrelonsWassy />} />

          <Route path="/depigeonnisation-wassy" element={<DepigeonnisationWassy />} />
          <Route path="/taupes-wassy" element={<TaupesWassy />} />

          {/* Bourbonne-les-Bains — tous les services */}
          <Route path="/deratisation-bourbonne-les-bains" element={<DeratisationBourbonne />} />
          <Route path="/guepes-frelons-bourbonne-les-bains" element={<GuepesFrelonsBourbonne />} />

          <Route path="/depigeonnisation-bourbonne-les-bains" element={<DepigeonnisationBourbonne />} />
          <Route path="/taupes-bourbonne-les-bains" element={<TaupesBourbonne />} />

          {/* Bologne — tous les services */}
          <Route path="/deratisation-bologne" element={<DeratisationBologne />} />
          <Route path="/guepes-frelons-bologne" element={<GuepesFrelonsBologne />} />

          <Route path="/taupes-bologne" element={<TaupesBologne />} />

          {/* Montier-en-Der — tous les services */}
          <Route path="/deratisation-montier-en-der" element={<DeratisationMontierEnDer />} />
          <Route path="/guepes-frelons-montier-en-der" element={<GuepesFrelonsMontierEnDer />} />

          <Route path="/depigeonnisation-montier-en-der" element={<DepigeonnisationMontierEnDer />} />
          <Route path="/taupes-montier-en-der" element={<TaupesMontierEnDer />} />

          {/* Chalindrey — tous les services */}
          <Route path="/deratisation-chalindrey" element={<DeratisationChalindrey />} />
          <Route path="/guepes-frelons-chalindrey" element={<GuepesFrelonsChalindrey />} />

          <Route path="/depigeonnisation-chalindrey" element={<DepigeonnisationChalindrey />} />
          <Route path="/taupes-chalindrey" element={<TaupesChalindrey />} />

          {/* Froncles — tous les services */}
          <Route path="/deratisation-froncles" element={<DeratisationFroncles />} />
          <Route path="/guepes-frelons-froncles" element={<GuepesFrelonsFroncles />} />

          <Route path="/taupes-froncles" element={<TaupesFroncles />} />

          {/* Châteauvillain — tous les services */}
          <Route path="/deratisation-chateauvillain" element={<DeratisationChateauvillain />} />
          <Route path="/guepes-frelons-chateauvillain" element={<GuepesFrelonsChateauvillain />} />

          <Route path="/taupes-chateauvillain" element={<TaupesChateauvillain />} />

          {/* Arc-en-Barrois — tous les services */}
          <Route path="/deratisation-arc-en-barrois" element={<DeratisationArcEnBarrois />} />
          <Route path="/guepes-frelons-arc-en-barrois" element={<GuepesFrelonsArcEnBarrois />} />

          <Route path="/taupes-arc-en-barrois" element={<TaupesArcEnBarrois />} />

          {/* Semoutiers-Montsaon — tous les services */}
          <Route path="/deratisation-semoutiers-montsaon" element={<DeratisationSemoutiersMontsaon />} />
          <Route path="/guepes-frelons-semoutiers-montsaon" element={<GuepesFrelonsSemoutiersMontsaon />} />

          <Route path="/taupes-semoutiers-montsaon" element={<TaupesSemoutiersMontsaon />} />

          {/* Troyes — Dératisation + Dépigeonnisation */}
          <Route path="/deratisation-troyes" element={<DeratisationTroyes />} />
          <Route path="/depigeonnisation-troyes" element={<DepigeonnisationTroyes />} />

          {/* Bar-sur-Aube — tous les services */}
          <Route path="/deratisation-bar-sur-aube" element={<DeratisationBarSurAube />} />
          <Route path="/guepes-frelons-bar-sur-aube" element={<GuepesFrelonsBarSurAube />} />

          <Route path="/depigeonnisation-bar-sur-aube" element={<DepigeonnisationBarSurAube />} />
          <Route path="/taupes-bar-sur-aube" element={<TaupesBarSurAube />} />

          {/* Vitry-le-François — Dépigeonnisation */}

          <Route path="/depigeonnisation-vitry-le-francois" element={<DepigeonnisationVitryLeFrancois />} />

          {/* Neufchâteau — Dératisation + Dépigeonnisation */}
          <Route path="/deratisation-neufchateau" element={<DeratisationNeufchateau />} />

          <Route path="/depigeonnisation-neufchateau" element={<DepigeonnisationNeufchateau />} />

          {/* Élimination Pigeons — Pages villes (particuliers) */}

          <Route path="*" element={<NotFound />} />
        </Routes>
        <FloatingCallButton />
        <CookieConsent />
      </Router>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
