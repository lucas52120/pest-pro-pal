import { ClipboardCheck, FileText, Phone, Search, ShieldCheck } from "lucide-react";
import { Section, ServiceStep, StepRow } from "@/components/ServiceBlocks";

const STEPS: ServiceStep[] = [
  { step: 1, icon: Phone, title: "Votre appel", text: "Vous me décrivez l'endroit et la gêne. Quelques photos prises de loin m'aident beaucoup." },
  { step: 2, icon: Search, title: "Diagnostic", text: "Sur place, je repère où les pigeons se posent, entrent et nichent, et je prends les mesures." },
  { step: 3, icon: FileText, title: "Devis", text: "Vous savez ce qui sera posé, où, et à quel prix, avant de vous engager." },
  { step: 4, icon: ShieldCheck, title: "Pose", text: "Filets, pics, fils ou répulsion : la protection adaptée, sans tuer les oiseaux." },
  { step: 5, icon: ClipboardCheck, title: "Contrôle", text: "Je vérifie les points de passage et je vous explique l'entretien." },
];

/** The five steps, identical on every pigeon town page. */
const PigeonSteps = ({ city }: { city: string }) => (
  <Section muted title={`Comment se passe un dépigeonnage à ${city} ?`} intro="Un seul interlocuteur, du premier appel au contrôle de la pose.">
    <StepRow steps={STEPS} />
  </Section>
);

export default PigeonSteps;
