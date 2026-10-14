import {
  Bot,
  Cloud,
  ShieldCheck,
  Database,
  Layers,
  Cpu,
  Globe,
  Zap,
  Users,
  Headphones,
  Rocket,
  Activity,
} from "lucide-react";
import { FaLinkedinIn, FaInstagram, FaFacebookF, FaXTwitter, FaWhatsapp } from "react-icons/fa6";

/* Icons live here, not in content/site.js, so the data file stays plain data
   and every section that needs a service/pillar icon resolves it the same way. */
export const SERVICE_ICONS = {
  ai: Bot,
  cloud: Cloud,
  security: ShieldCheck,
  data: Database,
  product: Layers,
};

export const STAT_ICONS = {
  rocket: Rocket,
  globe: Globe,
  activity: Activity,
  headphones: Headphones,
};

export const PILLAR_ICONS = {
  shield: ShieldCheck,
  cpu: Cpu,
  globe: Globe,
  zap: Zap,
  users: Users,
  headphones: Headphones,
};

export const SOCIAL_ICONS = {
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  facebook: FaFacebookF,
  twitter: FaXTwitter,
};

export const WhatsAppIcon = FaWhatsapp;
