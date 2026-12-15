"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import {
  getButtonClasses,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/Button";
import { trackWhatsAppClick, type WhatsAppCtaLocation } from "@/lib/analytics";

interface TrackedWhatsAppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  readonly href: string;
  readonly ctaLocation: WhatsAppCtaLocation;
  readonly serviceName?: string;
  readonly cityName?: string;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly unstyled?: boolean;
  readonly children: ReactNode;
}

export function TrackedWhatsAppLink({
  href,
  ctaLocation,
  serviceName,
  cityName,
  variant = "whatsapp",
  size = "md",
  unstyled = false,
  className,
  onClick,
  children,
  ...props
}: TrackedWhatsAppLinkProps) {
  const classes = unstyled ? className : getButtonClasses(variant, size, className);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      onClick={(event) => {
        trackWhatsAppClick({ ctaLocation, serviceName, cityName });
        onClick?.(event);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
