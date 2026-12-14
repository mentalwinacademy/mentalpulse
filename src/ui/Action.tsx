import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

export function Action({
  children,
  className = "sec",
  type = "button",
  ...props
}: PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>) {
  return (
    <button type={type} className={className} {...props}>
      {children}
    </button>
  );
}
