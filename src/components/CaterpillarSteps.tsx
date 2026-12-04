import { CalendarDays, FileText, Phone, Search, ShieldCheck } from "lucide-react";
import { Section, ServiceStep, StepRow } from "@/components/ServiceBlocks";

const STEPS: ServiceStep[] = [
  { step: 1, icon: Phone, title: "Votre appel", text: "Vous me dites ce que vous voyez : un nid dans un pin, une toile sur un chêne, des chenilles au sol. Une photo prise depuis le sol suffit." },
  { step: 2, icon: Search, title: "Repérage", text: "Sur place, je confirme l'espèce, je compte les nids et je choisis comment les atteindre : perche, échelle ou nacelle." },
  { step: 3, icon: FileText, title: "Devis", text: "Le prix, la méthode et le matériel sont écrits avant que vous ne vous engagiez." },
  { step: 4, icon: ShieldCheck, title: "Intervention", text: "En tenue de protection, je retire les nids, je pose les écopièges ou je traite, selon la saison." },
  { step: 5, icon: CalendarDays, title: "Suivi", text: "Je vous dis quoi surveiller et quand agir l'année suivante pour éviter le retour des nids." },
];

/** The five steps, identical on every processionary caterpillar town page. */
const CaterpillarSteps = ({ city }: { city: string }) => (
  <Section muted title={`Comment se passe l'intervention à ${city} ?`} intro="Du premier appel au suivi de l'année suivante, vous savez à chaque étape ce qui va se passer.">
    <StepRow steps={STEPS} />
  </Section>
);

export default CaterpillarSteps;
