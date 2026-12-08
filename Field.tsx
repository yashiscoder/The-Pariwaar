import type { InputHTMLAttributes } from "react";

// A labelled text input. Reused by every form in the app.
export function Field({
  label,
  ...props
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="fl">
      <span>{label}</span>
      <input {...props} />
    </label>
  );
}
