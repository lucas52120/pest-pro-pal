import { ClipboardCheck, FileText, Phone, Search, Shovel } from "lucide-react";
import { Section, ServiceStep, StepRow } from "@/components/ServiceBlocks";

const STEPS: ServiceStep[] = [
  { step: 1, icon: Phone, title: "Votre appel", text: "Vous me décrivez le terrain et les taupinières. Quelques photos m'aident beaucoup." },
  { step: 2, icon: Search, title: "Diagnostic", text: "Sur place, je cherche les galeries actives et je vérifie que c'est bien une taupe." },
  { step: 3, icon: FileText, title: "Devis", text: "Vous connaissez le prix et le nombre de contrôles avant de vous engager." },
  { step: 4, icon: Shovel, title: "Piégeage", text: "Je pose des pièges mécaniques dans les bonnes galeries, sans produit chimique." },
  { step: 5, icon: ClipboardCheck, title: "Contrôle", text: "Je relève les pièges, je vérifie l'activité et je retire tout le matériel." },
];

/** The five steps, identical on every mole town page. */
const MoleSteps = ({ city }: { city: string }) => (
  <Section muted title={`Comment se passe le piégeage des taupes à ${city} ?`} intro="Un seul interlocuteur, de votre appel au dernier contrôle.">
    <StepRow steps={STEPS} />
  </Section>
);

export default MoleSteps;
