import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { cn } from "../lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "accent" | "inverse";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex touch-manipulation items-center justify-center gap-2 rounded-control font-semibold tracking-[-0.007em] transition-[transform,background-color,border-color,color,box-shadow] duration-[160ms] ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] focus-ring disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100 motion-reduce:active:scale-100";

const variants: Record<Variant, string> = {
  primary:
    "bg-[#1466E8] text-white shadow-[0_1px_2px_rgba(20,102,232,0.16)] hover:bg-[#1054C4] hover:shadow-[0_8px_18px_-6px_rgba(20,102,232,0.4)] active:bg-[#1054C4]",
  secondary:
    "border border-[#1466E8] bg-paper text-[#1466E8] hover:bg-[#F0F6FF] active:bg-[#E6F0FF]",
  ghost: "text-[#1466E8] hover:text-[#1054C4] hover:bg-[#F0F6FF] active:bg-[#E6F0FF]",
  accent:
    "bg-[#1466E8] text-white shadow-[0_1px_2px_rgba(20,102,232,0.16)] hover:bg-[#1054C4] hover:shadow-[0_8px_18px_-6px_rgba(20,102,232,0.4)] active:bg-[#1054C4]",
  inverse: "border border-paper/20 bg-transparent text-paper hover:bg-paper/10 active:bg-paper/15",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-3.5 text-[14px]",
  md: "h-11 px-4 text-[15px]",
  lg: "h-12 px-5 text-[15px]",
};

export function buttonClass(
  variant: Variant = "primary",
  size: Size = "md",
  className?: string,
): string {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}) {
  return (
    <button
      type={type}
      className={buttonClass(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          <span className="sr-only">Loading</span>
        </>
      ) : null}
      {children}
    </button>
  );
}

export function LinkButton({
  to,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: LinkProps & { variant?: Variant; size?: Size; children: ReactNode }) {
  return (
    <Link to={to} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

type Tone = "neutral" | "accent" | "positive" | "caution";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const tones: Record<Tone, string> = {
    neutral: "border-line bg-mist text-ink-mute",
    accent: "border-accent/20 bg-accent-soft text-accent-strong",
    positive: "border-positive/20 bg-positive/10 text-positive",
    caution: "border-caution/20 bg-caution/10 text-caution",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ScoreBar({
  label,
  points,
  max,
  detail,
}: {
  label: string;
  points: number;
  max: number;
  detail?: string;
}) {
  const width = max > 0 ? Math.round((points / max) * 100) : 0;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className="text-ink-soft">{label}</span>
        <span className="tabular-nums text-ink-mute">
          {points}/{max}
        </span>
      </div>
      <div
        className="mt-1.5 h-2 overflow-hidden rounded-full bg-mist"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={points}
        aria-valuetext={`${points} of ${max}`}
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ width: `${width}%` }}
        />
      </div>
      {detail ? <p className="mt-1 text-[11px] leading-4 text-ink-mute">{detail}</p> : null}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-2 text-[26px] sm:text-[32px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#0B1729]">
        {title}
      </h2>
      {description ? (
        <p className="mt-2.5 text-[16px] sm:text-[17px] font-normal leading-[1.6] text-ink-mute">{description}</p>
      ) : null}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("border-b border-line pb-8", className)}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
            {title}
          </h1>
          {description ? (
            <p className="mt-3 text-[16px] sm:text-[17px] font-normal leading-[1.6] text-ink-soft">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
    </header>
  );
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  secondaryAction,
}: {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
  secondaryAction?: ReactNode;
}) {
  return (
    <div className="card-surface p-8 text-center sm:p-12">
      {icon ? (
        <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
          {icon}
        </span>
      ) : null}
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mx-auto mt-2 max-w-prose text-sm leading-6 text-ink-mute">{description}</p>
      {action || secondaryAction ? (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {action}
          {secondaryAction}
        </div>
      ) : null}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("skeleton-shimmer rounded-card", className)} />
  );
}

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-md rounded-card bg-[#0B1729] px-4 py-3 text-center text-sm text-white shadow-overlay lg:bottom-6"
    >
      {message}
    </div>
  );
}
