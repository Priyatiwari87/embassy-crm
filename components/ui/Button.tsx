import clsx from "clsx";
import { ButtonHTMLAttributes, forwardRef } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
};

const styles = {
  base: "inline-flex items-center justify-center rounded-md font-medium transition-colors",
  size: {
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-4 text-sm",
    lg: "h-12 px-5 text-base",
  },
  variant: {
    primary:
      "bg-[color:var(--color-crimson)] text-[color:var(--color-white)] hover:opacity-90",
    secondary:
      "bg-[color:var(--color-gold)] text-[color:var(--color-ink)] hover:opacity-90",
    ghost:
      "bg-transparent text-ink hover:bg-[color:var(--color-white)] dark:hover:bg-neutral-900 ring-grey",
  },
};

const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { className, variant = "primary", size = "md", ...props },
  ref
) {
  return (
    <button
      ref={ref}
      className={clsx(styles.base, styles.size[size], styles.variant[variant], className)}
      {...props}
    />
  );
});

export default Button;





