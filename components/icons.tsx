import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function BaseIcon({ className = "h-5 w-5", children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 12h14" />
      <path d="m13 5 7 7-7 7" />
    </BaseIcon>
  );
}

export function Phone(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M22 16.4v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.6 5.2 2 2 0 0 1 5.5 3h3a2 2 0 0 1 2 1.7l.4 2.6a2 2 0 0 1-.6 1.8L8.7 10.7a16 16 0 0 0 4.6 4.6l1.6-1.6a2 2 0 0 1 1.8-.6l2.6.4a2 2 0 0 1 1.7 1.9Z" />
    </BaseIcon>
  );
}

export function Car(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 15h14l-1.6-5a3 3 0 0 0-2.9-2H9.5a3 3 0 0 0-2.9 2L5 15Z" />
      <path d="M4 15v3a1 1 0 0 0 1 1h1" />
      <path d="M20 15v3a1 1 0 0 1-1 1h-1" />
      <circle cx="7.5" cy="16.5" r="1.5" />
      <circle cx="16.5" cy="16.5" r="1.5" />
    </BaseIcon>
  );
}

export function ShieldCheck(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3 5 6v6c0 5 3.4 8.5 7 9 3.6-.5 7-4 7-9V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8L15 10.2" />
    </BaseIcon>
  );
}

export function Star(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.2l-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    </BaseIcon>
  );
}

export function Sparkles(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3 13.6 7 18 8.6 13.6 10.2 12 14.2 10.4 10.2 6 8.6 10.4 7 12 3Z" />
      <path d="M19 14.5 19.9 17l2.6.9-2.6.9-.9 2.5-.9-2.5-2.6-.9 2.6-.9.9-2.5Z" />
      <path d="M5 14.5 5.9 17l2.6.9-2.6.9-.9 2.5-.9-2.5-2.6-.9 2.6-.9.9-2.5Z" />
    </BaseIcon>
  );
}

export function Clock(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </BaseIcon>
  );
}

export function Dollar(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 2v20" />
      <path d="M16.5 6.5c0-1.7-2-3-4.5-3S7.5 4.8 7.5 6.5 9.5 9.5 12 9.5s4.5 1.3 4.5 3-2 3-4.5 3-4.5-1.3-4.5-3" />
    </BaseIcon>
  );
}

export function PaletteIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3a9 9 0 0 0 0 18h1.2a2.3 2.3 0 0 0 0-4.6h-.7A2.5 2.5 0 0 1 10 14V12.6a2 2 0 0 1 2-2h1.5A4.5 4.5 0 0 0 18 6.1 9 9 0 0 0 12 3Z" />
      <circle cx="7.5" cy="10" r=".6" fill="currentColor" />
      <circle cx="9.5" cy="7.5" r=".6" fill="currentColor" />
      <circle cx="13" cy="7" r=".6" fill="currentColor" />
    </BaseIcon>
  );
}

export function LayersIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m12 4 8 4-8 4-8-4 8-4Z" />
      <path d="m4 12 8 4 8-4" />
      <path d="m4 16 8 4 8-4" />
    </BaseIcon>
  );
}

export function BadgeCheck(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m9 20 3-1.5L15 20l1.2-3.4L20 15l-3.8-1.6L15 10l-3 1.5L9 10l-1.2 3.4L4 15l3.8 1.6L9 20Z" />
      <path d="m10.3 15 1.2 1.2 2.6-2.7" />
    </BaseIcon>
  );
}

export function Check(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m5 12 4 4 10-10" />
    </BaseIcon>
  );
}

export function MapPin(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 21s6-5.7 6-11a6 6 0 0 0-12 0c0 5.3 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </BaseIcon>
  );
}

export function Mail(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </BaseIcon>
  );
}

export function Building(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 20V8l8-4 8 4v12" />
      <path d="M9 20v-4h6v4" />
      <path d="M8 10h.01" />
      <path d="M12 10h.01" />
      <path d="M16 10h.01" />
      <path d="M8 13h.01" />
      <path d="M12 13h.01" />
      <path d="M16 13h.01" />
    </BaseIcon>
  );
}

export function PaintIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M19 11a7 7 0 1 0-7 7h.7a2 2 0 0 0 0-4H12a2.5 2.5 0 0 1-2.5-2.5V11A2 2 0 0 1 11.5 9H14a5 5 0 0 0 5-5" />
    </BaseIcon>
  );
}

export function Menu(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </BaseIcon>
  );
}

export function Close(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m6 6 12 12" />
      <path d="m18 6-12 12" />
    </BaseIcon>
  );
}

export function Upload(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 16V5" />
      <path d="m7 10 5-5 5 5" />
      <path d="M5 19h14" />
    </BaseIcon>
  );
}
