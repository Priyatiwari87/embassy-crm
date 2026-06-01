import { SelectHTMLAttributes } from "react";
import clsx from "clsx";

export default function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  const { className, ...rest } = props;
  return (
    <select
      className={clsx("h-10 px-3 rounded-md ring-grey bg-white dark:bg-neutral-900 text-sm", className)}
      {...rest}
    />
  );
}





