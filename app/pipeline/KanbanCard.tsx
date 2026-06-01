"use client";

import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import Badge from "../../components/ui/Badge";

export default function KanbanCard({ id, client, date, budget }: { id: string; client: string; date: string; budget: string }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });
  const style = {
    transform: CSS.Translate.toString(transform),
  };
  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}
      className="card dark:card-dark p-3 cursor-grab active:cursor-grabbing">
      <div className="text-sm font-semibold">{client}</div>
      <div className="text-xs text-ink/70 mt-1">{date}</div>
      <div className="mt-2">
        <Badge color="gold">{budget}</Badge>
      </div>
    </div>
  );
}





