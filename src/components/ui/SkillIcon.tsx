import { Bot, Code2, Container, Database, Layers, Server, ShieldCheck, Smartphone } from 'lucide-react';
import type { SkillIconName } from '../../types/content';

const icons = {
  server: Server,
  code: Code2,
  layers: Layers,
  database: Database,
  container: Container,
  bot: Bot,
  smartphone: Smartphone,
  shield: ShieldCheck,
} satisfies Record<SkillIconName, unknown>;

export function SkillIcon({ name, className = 'size-[18px]' }: { name: SkillIconName; className?: string }) {
  const Icon = icons[name] ?? Code2;
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}
