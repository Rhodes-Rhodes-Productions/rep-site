import * as React from "react";
export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`w-full rounded-md border border-neutral-300 p-3 outline-none focus:ring-2 ${props.className || ""}`} />;
}
