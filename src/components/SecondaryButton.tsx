import type { ButtonHTMLAttributes, ReactNode } from "react";

type SecondaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export default function SecondaryButton({ children, className = "", ...props }: SecondaryButtonProps) {
  return (
    <button className={`btn btn-secondary ${className}`} type="button" {...props}>
      {children}
    </button>
  );
}
