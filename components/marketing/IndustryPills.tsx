import {
  BarChart3,
  Building2,
  GraduationCap,
  HeartPulse,
  Megaphone,
  PhoneCall,
  Rocket,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { home } from "@/content/site";
import { PillLinks } from "@/components/marketing/v2";

const industryIcons = {
  building: Building2,
  education: GraduationCap,
  phone: PhoneCall,
  retail: ShoppingBag,
  data: BarChart3,
  launch: Rocket,
  insurance: ShieldCheck,
  marketing: Megaphone,
  medical: HeartPulse,
} as const;

/** "Industries we work with" pill grid (homepage and services). */
export function IndustryPills() {
  return (
    <PillLinks
      items={home.industries.map((ind) => {
        const Icon = industryIcons[ind.icon as keyof typeof industryIcons];
        return { label: ind.label, href: ind.href, icon: <Icon size={18} /> };
      })}
    />
  );
}
