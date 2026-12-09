import { forwardRef, type CSSProperties, type ImgHTMLAttributes, type Ref } from 'react';
import { motion } from 'framer-motion';
import {
  Activity, BarChart3, Boxes, Building2, ClipboardCheck, Cloud, Code2, Database,
  Factory, FileText, HardHat, Headphones, HeartPulse, Laptop, LockKeyhole, Network,
  Package, Server, ShieldCheck, ShoppingBag, Truck, Users, Wallet,
  type LucideIcon,
} from 'lucide-react';
import './ModuleImage.css';

const artworkPrefix = 'module-art:';

const subjects: Record<string, { label: string; icons: LucideIcon[] }> = {
  meeting: { label: 'Business planning', icons: [Users, ClipboardCheck, Building2, FileText] },
  computers: { label: 'Digital operations', icons: [Laptop, Code2, Activity, Headphones] },
  finance: { label: 'Finance operations', icons: [Wallet, BarChart3, FileText, ClipboardCheck] },
  cloud: { label: 'Cloud infrastructure', icons: [Server, Network, Cloud, LockKeyhole, ShieldCheck] },
  industrial: { label: 'Industrial operations', icons: [Factory, HardHat, ClipboardCheck, Activity] },
  logistics: { label: 'Logistics', icons: [Truck, Package, Boxes, Network] },
  services: { label: 'Service delivery', icons: [Building2, ShoppingBag, HeartPulse, Users] },
};

const palettes = [
  [215, 166], [183, 208], [158, 194], [29, 9], [234, 200], [144, 177],
  [198, 223], [253, 194], [205, 156], [36, 166], [189, 230], [220, 256],
];

export const ModuleImage = forwardRef<
  HTMLImageElement | HTMLSpanElement,
  ImgHTMLAttributes<HTMLImageElement>
>(function ModuleImage({ src, ...props }, ref) {
  if (!src?.startsWith(artworkPrefix)) {
    return <img {...props} ref={ref as Ref<HTMLImageElement>} src={src} />;
  }

  const [subject, index] = src.slice(artworkPrefix.length).split('/');
  const seed = Number(index) || 0;
  const { label, icons } = subjects[subject] ?? subjects.computers;
  const Icon = icons[Math.floor(seed / 7) % icons.length] ?? Database;
  const [primary, accent] = palettes[seed % palettes.length];
  const layout = Math.floor(seed / palettes.length) % 4;
  const style = {
    ...props.style,
    '--module-primary': primary,
    '--module-accent': accent,
    '--module-angle': `${105 + (seed * 17) % 65}deg`,
  } as CSSProperties;

  return (
    <span
      ref={ref as Ref<HTMLSpanElement>}
      className={`module-image-artwork ${props.className ?? ''}`}
      data-module-artwork={src}
      data-layout={layout}
      style={style}
      title={props.title}
      role={props.alt ? 'img' : undefined}
      aria-label={props.alt ? `${label} illustration` : undefined}
      aria-hidden={!props.alt || undefined}
    >
      <span className="module-image-artwork__field" aria-hidden="true" />
      <span className="module-image-artwork__outline" aria-hidden="true" />
      <Icon className="module-image-artwork__icon" aria-hidden="true" strokeWidth={1.55} />
    </span>
  );
});

export const MotionModuleImage = motion.create(ModuleImage);
