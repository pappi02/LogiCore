import React from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  Check,
  Clock,
  Cloud,
  Code2,
  FileText,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

/** Name-based wrapper around Lucide, kept for pages that pass icon names as strings. */
const map: Record<string, LucideIcon> = {
  menu: Menu,
  close: X,
  arrow: ArrowRight,
  phone: Phone,
  mail: Mail,
  location: MapPin,
  check: Check,
  star: Star,
  code: Code2,
  cloud: Cloud,
  security: Lock,
  shield: ShieldCheck,
  rocket: Rocket,
  sparkles: Sparkles,
  trophy: Trophy,
  time: Clock,
  team: Users,
  growth: TrendingUp,
  document: FileText,
};

const sizes = { xs: 14, sm: 16, md: 20, lg: 24, xl: 32 };

export interface IconProps {
  name: string;
  size?: keyof typeof sizes;
  color?: string;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 'md', color, className }) => {
  const px = sizes[size];
  if (name === 'whatsapp') {
    return (
      <span style={color ? { color } : undefined} className={className}>
        <WhatsAppIcon size={px} />
      </span>
    );
  }
  const Cmp = map[name] ?? Sparkles;
  return <Cmp size={px} color={color} strokeWidth={1.75} className={className} aria-hidden="true" />;
};
