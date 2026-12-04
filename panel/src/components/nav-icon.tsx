import {
  Archive,
  BookOpen,
  Building2,
  CalendarDays,
  ChartColumn,
  CheckSquare,
  CircleAlert,
  Cuboid,
  FileText,
  Inbox,
  Layers,
  MapPin,
  Receipt,
  RefreshCw,
  Settings,
  ShoppingCart,
  Sun,
  Target,
  UserPlus,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { NavEntry } from "@/lib/navigation";

const map: Record<NavEntry["icon"], LucideIcon> = {
  inbox: Inbox,
  sun: Sun,
  userPlus: UserPlus,
  target: Target,
  file: FileText,
  building: Building2,
  mapPin: MapPin,
  cube: Cuboid,
  scroll: FileText,
  alert: CircleAlert,
  wrench: Wrench,
  calendar: CalendarDays,
  refresh: RefreshCw,
  layers: Layers,
  check: CheckSquare,
  users: Users,
  receipt: Receipt,
  book: BookOpen,
  archive: Archive,
  cart: ShoppingCart,
  chart: ChartColumn,
  settings: Settings,
};

export function NavIcon({
  name,
  size = 14,
  className,
}: {
  name: NavEntry["icon"];
  size?: number;
  className?: string;
}) {
  const Icon = map[name];
  return <Icon size={size} strokeWidth={1.75} className={className} aria-hidden />;
}
