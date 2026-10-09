import { cn } from "@/lib/utils";

const control =
  "w-full rounded-xl border bg-white/[0.03] px-4 text-sm text-fg outline-none transition-colors placeholder:text-fg-subtle focus:border-orange";

type FieldProps = {
  label: string;
  error?: string;
  hint?: string;
  id: string;
  optional?: boolean;
  children: React.ReactNode;
};

export function Field({ label, error, hint, id, optional, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium text-fg">
        <span>{label}</span>
        {optional && <span className="text-xs font-normal text-fg-subtle">Optional</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-fg-subtle">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-ember">
          {error}
        </p>
      )}
    </div>
  );
}

export function inputClass(error?: string) {
  return cn(control, "h-12", error ? "border-ember" : "border-border-strong");
}
export function areaClass(error?: string) {
  return cn(
    control,
    "min-h-32 resize-y py-3 leading-relaxed",
    error ? "border-ember" : "border-border-strong",
  );
}
export function selectClass(error?: string) {
  return cn(
    control,
    "h-12 appearance-none bg-[url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23a3a7bd%22%20stroke-width=%222%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22><path%20d=%22m6%209%206%206%206-6%22/></svg>')] bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10 [&>option]:bg-[#0d0f1c] [&>option]:text-white",
    error ? "border-ember" : "border-border-strong",
  );
}
