"use client";

import { useDroppable } from "@dnd-kit/core";
import KanbanCard from "./KanbanCard";
import { Lead } from "@/lib/data";

export default function KanbanColumn({
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: Lead[];
}) {
  const { isOver, setNodeRef } = useDroppable({ id });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-ink/60">{items.length}</div>
      </div>
      <div
        ref={setNodeRef}
        className={`min-h-32 p-2 rounded-md border border-gray-200 dark:border-neutral-700 ${isOver ? "bg-stone-50" : "bg-transparent"}`}
      >
        <div className="space-y-2">
          {items.map((l) => (
            <KanbanCard key={l.id} id={l.id} client={l.client} date={l.date} budget={l.budget} />
          ))}
        </div>
      </div>
    </div>
  );
}





