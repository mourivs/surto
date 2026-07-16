import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "danger";

const base =
  "inline-flex items-center justify-center whitespace-nowrap text-label font-bold uppercase tracking-[3px] px-[30px] py-4 transition-colors duration-[--dur-fast] ease-[--ease] disabled:opacity-40 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-gamma text-blackout border border-gamma hover:bg-transparent hover:text-gamma",
  ghost:
    "bg-transparent text-gamma border border-gamma hover:bg-gamma hover:text-blackout",
  danger: "bg-transparent text-magenta border border-magenta",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  href?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  href,
  children,
  className = "",
  type = "button",
  ...rest
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
