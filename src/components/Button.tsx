import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant =
  | "solid-white"
  | "outline-white"
  | "solid-blue"
  | "gradient-blue";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  "solid-white":
    "bg-white text-[#050d2b] hover:bg-slate-100 focus-visible:ring-white",
  "outline-white":
    "bg-transparent text-white border border-white hover:bg-white/10 focus-visible:ring-white",
  "solid-blue":
    "bg-[#0a25c9] text-white hover:bg-[#081ea6] focus-visible:ring-[#0a25c9]",
  "gradient-blue":
    "bg-gradient-to-r from-[#04135e] via-[#071ea3] to-[#0b2be0] text-white hover:brightness-110 focus-visible:ring-[#0b2be0]",
};

export function Button({
  variant = "solid-blue",
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={[
        "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm sm:text-base font-bold leading-none transition cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
        fullWidth ? "w-full" : "w-fit",
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {leftIcon ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {leftIcon}
        </span>
      ) : null}
      <span>{children}</span>
      {rightIcon ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {rightIcon}
        </span>
      ) : null}
    </button>
  );
}
