"use client";

import { useState } from "react";

export default function Switch({
  defaultChecked,
  onChange,
  label,
}: {
  defaultChecked?: boolean;
  onChange?: (v: boolean) => void;
  label?: string;
}) {
  const [on, setOn] = useState(!!defaultChecked);
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <span className="text-sm">{label}</span>
      <span
        onClick={() => {
          setOn((v) => {
            onChange?.(!v);
            return !v;
          });
        }}
        className={`w-10 h-6 rounded-full p-1 transition-colors ${on ? "bg-(--color-crimson)" : "bg-gray-200 dark:bg-neutral-800"}`}
      >
        <span
          className={`block w-4 h-4 rounded-full bg-white transition-transform ${on ? "translate-x-4" : "translate-x-0"}`}
        />
      </span>
    </label>
  );
}





