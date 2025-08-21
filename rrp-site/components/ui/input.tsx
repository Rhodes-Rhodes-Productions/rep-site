import * as React from "react";
export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`h-10 w-full rounded-md border border-neutral-300 px-3 outline-none focus:ring-2 ${props.className || ""}`} />;
}
