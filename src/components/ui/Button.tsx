import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

export type ButtonVariant = "whatsapp" | "secondary" | "outline-dark";
export type ButtonSize = "md" | "lg";

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hygiene-cyan focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed min-h-[2.75rem]";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  whatsapp:
    "bg-whatsapp-emerald text-on-whatsapp-emerald hover:bg-whatsapp-emerald-hover shadow-sm",
  secondary:
    "bg-surface text-navy-authority border border-outline hover:bg-surface-subtle",
  "outline-dark":
    "bg-navy-subtle text-on-navy-authority border border-on-navy-subtle/20 hover:bg-navy-subtle/80",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "px-5 py-2.5 text-[0.9375rem]",
  lg: "px-6 py-3.5 text-[0.9375rem]",
};

export function getButtonClasses(
  variant: ButtonVariant = "whatsapp",
  size: ButtonSize = "md",
  extraClassName?: string
): string {
  return [BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], extraClassName]
    .filter(Boolean)
    .join(" ");
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly children: ReactNode;
}

export function Button({
  variant = "whatsapp",
  size = "md",
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ActionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  readonly href: string;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly external?: boolean;
  readonly children: ReactNode;
}

export function ActionLink({
  href,
  variant = "whatsapp",
  size = "md",
  external = false,
  className,
  children,
  ...props
}: ActionLinkProps) {
  const classes = getButtonClasses(variant, size, className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
