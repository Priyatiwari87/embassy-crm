export function Table({ children }: { children: React.ReactNode }) {
  return <div className="overflow-x-auto"><table className="w-full text-sm">{children}</table></div>;
}
export function THead({ children }: { children: React.ReactNode }) {
  return <thead className="text-left text-ink/70"><tr>{children}</tr></thead>;
}
export function TH({ children }: { children: React.ReactNode }) {
  return <th className="py-2 border-b border-gray-200 dark:border-neutral-700">{children}</th>;
}
export function TBody({ children }: { children: React.ReactNode }) {
  return <tbody className="divide-y divide-(--color-grey)">{children}</tbody>;
}
export function TR({ children }: { children: React.ReactNode }) {
  return <tr className="hover:bg-stone-50/60 dark:hover:bg-neutral-950">{children}</tr>;
}
export function TD({ children }: { children: React.ReactNode }) {
  return <td className="py-2">{children}</td>;
}





