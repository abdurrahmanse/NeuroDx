import { BookOpen, FlaskConical, HelpCircle, Send, ShieldCheck, Target, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  question: HelpCircle,
  literature: BookOpen,
  data: ShieldCheck,
  modelling: FlaskConical,
  evaluation: Target,
  publish: Send,
};

export function StageIcon({ id, className }: { id: string; className?: string }) {
  const Icon = icons[id] ?? HelpCircle;
  return <Icon className={className} aria-hidden />;
}
