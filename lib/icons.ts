// Icon map — resolves string keys from data.ts to Lucide components.
// Only imported by client components, never passed across the server boundary.
import {
  Search,
  BarChart2,
  MessageSquare,
  ClipboardCheck,
  Briefcase,
  GraduationCap,
  TrendingUp,
  Leaf,
  Scale,
  FileText,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Search,
  BarChart2,
  MessageSquare,
  ClipboardCheck,
  Briefcase,
  GraduationCap,
  TrendingUp,
  Leaf,
  Scale,
  FileText,
};
