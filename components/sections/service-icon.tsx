import {
  Globe, ShoppingCart, Store, Rocket, Briefcase, Building2, Megaphone, Target,
  TrendingUp, Server, Wrench, ArrowLeftRight, Gauge, Palette, Cpu, Zap, Eye,
  LineChart, ShieldCheck, Users, Clock, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Globe, ShoppingCart, Store, Rocket, Briefcase, Building2, Megaphone, Target,
  TrendingUp, Server, Wrench, ArrowLeftRight, Gauge, Palette, Cpu, Zap, Eye,
  LineChart, ShieldCheck, Users, Clock,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Globe;
  return <Icon className={className} aria-hidden />;
}
