import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "onDark";
type Size = "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-marigold-500 text-moss-900 hover:bg-marigold-400 active:bg-marigold-600 shadow-sm",
  secondary:
    "bg-transparent text-moss-900 ring-1 ring-inset ring-moss-300 hover:bg-moss-50 hover:ring-moss-400",
  onDark:
    "bg-paper-100 text-moss-900 hover:bg-white ring-1 ring-inset ring-transparent",
};

const SIZES: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

function classes(variant: Variant, size: Size, className?: string) {
  return [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold",
    "transition-[background-color,box-shadow,transform] duration-200",
    "hover:-translate-y-px active:translate-y-0",
    "disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    SIZES[size],
    className ?? "",
  ].join(" ");
}

interface LinkProps extends ComponentPropsWithoutRef<"a"> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

/** A link styled as a button. Used for tel:, mailto:, wa.me and #anchors. */
export function ButtonLink({ variant = "primary", size = "md", className, children, ...rest }: LinkProps) {
  return (
    <a className={classes(variant, size, className)} {...rest}>
      {children}
    </a>
  );
}

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function Button({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  return (
    <button className={classes(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
