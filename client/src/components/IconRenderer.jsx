import {
  Building2,
  Briefcase,
  Layers,
  ShoppingBag,
  LayoutDashboard,
  RefreshCw,
  Server,
  Smartphone,
  Monitor,
  ServerCog,
  Database,
  Code2,
  Cloud,
  Sparkles,
  Award,
  Globe,
  ShieldCheck,
} from 'lucide-react';

const ICON_MAP = {
  Building2,
  Briefcase,
  Layers,
  ShoppingBag,
  LayoutDashboard,
  RefreshCw,
  Server,
  Smartphone,
  Monitor,
  ServerCog,
  Database,
  Code2,
  Cloud,
  Sparkles,
  Award,
  Globe,
  ShieldCheck,
};

export const IconRenderer = ({ name, size = 22, className = '' }) => {
  const IconComponent = ICON_MAP[name] || Code2;
  return <IconComponent size={size} className={className} />;
};
