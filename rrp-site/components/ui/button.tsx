import * as React from "react";


type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: "default" | "secondary" | "outline";
  size?: "sm" | "lg";
  className?: string;
  children: React.ReactNode;
};

export function Button({ asChild, variant="default", size, className, children, ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  const variants: Record<string, string> = {
    default: "bg-black text-white hover:opacity-90",
    secondary: "bg-neutral-200 text-black hover:bg-neutral-300",
    outline: "border border-neutral-300 text-black hover:bg-neutral-100",
  };
  const sizes: Record<string, string> = {
    sm: "h-9 px-3 rounded-xl text-sm",
    lg: "h-12 px-5 rounded-2xl text-base",
  };
  const cls = (base, variants[variant], size ? sizes[size] : "h-10 px-4 rounded-xl", className);
  if (asChild) {
    return <span className={cls} {...props}>{children}</span>;
  }
  return <button className={cls} {...props}>{children}</button>;
}
