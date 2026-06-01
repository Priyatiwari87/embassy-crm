import { InputHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={clsx(
          "h-10 px-3 rounded-md ring-grey bg-white dark:bg-neutral-900 text-sm w-full",
          className
        )}
        {...props}
      />
    );
  }
);

export default Input;





