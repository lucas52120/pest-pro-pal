import { ClipboardCheck, FileText, Phone, Search, SprayCan } from "lucide-react";
import { Section, ServiceStep, StepRow } from "@/components/ServiceBlocks";

const STEPS: ServiceStep[] = [
  { step: 1, icon: Phone, title: "Votre appel", text: "Vous me dites quel insecte vous voyez, où et depuis quand. Une photo de près m'aide à préparer le passage." },
  { step: 2, icon: Search, title: "Identification", text: "Sur place, je confirme l'espèce et je cherche d'où elle vient : nid, paquet, tapis, fissure ou cave." },
  { step: 3, icon: FileText, title: "Devis", text: "Le prix, le produit et le nombre de passages sont écrits avant que vous ne vous engagiez." },
  { step: 4, icon: SprayCan, title: "Traitement", text: "Appât, gel, pulvérisation localisée ou nébulisation, selon l'insecte et ceux qui vivent chez vous." },
  { step: 5, icon: ClipboardCheck, title: "Contrôle", text: "Je repasse quand des œufs peuvent éclore, et je vous laisse les conseils pour éviter le retour." },
];

/** The five steps, identical on every insect town page. */
const InsectSteps = ({ city }: { city: string }) => (
  <Section muted title={`Comment se passe une désinsectisation à ${city} ?`} intro="De l'identification de l'insecte au contrôle, vous savez à chaque étape ce qui va se passer.">
    <StepRow steps={STEPS} />
  </Section>
);

export default InsectSteps;
