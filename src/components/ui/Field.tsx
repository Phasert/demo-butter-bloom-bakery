import { cloneElement, isValidElement, useId } from "react";

export const inputClass =
  "w-full rounded-2xl border border-cocoa/20 bg-cream px-4 py-3.5 text-base placeholder:text-cocoa-soft/60 focus:border-cocoa/50 aria-[invalid=true]:border-strawberry-deep";

/** Labelled form field that wires up aria-describedby / aria-invalid for its single child control. */
export function Field({
  label,
  error,
  hint,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactElement<Record<string, unknown>>;
  className?: string;
}) {
  const id = useId();
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  const describedBy = [hint ? hintId : null, error ? errId : null].filter(Boolean).join(" ") || undefined;
  const control = isValidElement(children)
    ? cloneElement(children, { id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })
    : children;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {control}
      {hint && (
        <p id={hintId} className="mt-1.5 text-xs text-cocoa-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} className="mt-1.5 text-sm font-medium text-strawberry-deep" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
