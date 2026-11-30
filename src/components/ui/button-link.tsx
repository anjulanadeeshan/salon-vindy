import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "text";
  className?: string;
} & Pick<ComponentProps<"a">, "target" | "rel" | "aria-label">;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link href={href} className={`button-link button-${variant} ${className}`} {...props}>
      {children}
    </Link>
  );
}
