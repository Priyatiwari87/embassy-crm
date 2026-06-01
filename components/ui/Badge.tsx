import clsx from "clsx";

export default function Badge({
  children,
  color = "default",
}: {
  children: React.ReactNode;
  color?: "default" | "gold" | "crimson" | "ink";
}) {
  const map = {
    default: "bg-[color:var(--color-grey)] text-ink",
    gold: "bg-[color:var(--color-gold)] text-ink",
    crimson: "bg-[color:var(--color-crimson)] text-[color:var(--color-white)]",
    ink: "bg-[color:var(--color-ink)] text-[color:var(--color-white)]",
  };
  return <span className={clsx("px-2 py-0.5 rounded text-xs font-medium", map[color])}>{children}</span>;
}





