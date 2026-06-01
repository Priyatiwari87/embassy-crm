"use client";

import { DndContext, DragEndEvent } from "@dnd-kit/core";
import KanbanColumn from "./KanbanColumn";
import { useState } from "react";

import { leads as seed, pipelineStages } from "@/lib/data";
import type { Stage, Lead } from "@/lib/data";

type Board = Record<Stage, Lead[]>;

const toBoard = (arr: Lead[]): Board => ({
  Enquiry: arr.filter((l) => l.stage === "Enquiry"),
  Tasting: arr.filter((l) => l.stage === "Tasting"),
  Proposal: arr.filter((l) => l.stage === "Proposal"),
  Confirmed: arr.filter((l) => l.stage === "Confirmed"),
});

export default function Kanban() {
  const [board, setBoard] = useState<Board>(toBoard(seed));

  const onDragEnd = (e: DragEndEvent) => {
    const id = e.active.id as string;
    const overCol = e.over?.id as Stage | undefined;

    if (!overCol) return;

    const sourceCol = pipelineStages.find((col) =>
      board[col].some((l) => l.id === id)
    );

    if (!sourceCol || sourceCol === overCol) return;

    const item = board[sourceCol].find((l) => l.id === id)!;

    setBoard((prev) => {
      const next: Board = { ...prev };

      next[sourceCol] = prev[sourceCol].filter((l) => l.id !== id);

      next[overCol] = [
        { ...item, stage: overCol },
        ...prev[overCol],
      ];

      return next;
    });
  };

  return (
    <DndContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {pipelineStages.map((col) => (
          <div key={col} className="card dark:card-dark p-3">
            <KanbanColumn
              id={col}
              title={col}
              items={board[col]}
            />
          </div>
        ))}
      </div>
    </DndContext>
  );
}




