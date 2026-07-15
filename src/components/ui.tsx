import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode
} from "react";
import { cn } from "@/lib/utils";

export function Button({
  children,
  className,
  variant = "primary",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
}) {
  return (
    <button
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-ocean focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-offset-zinc-950",
        variant === "primary" &&
          "bg-ocean text-white shadow-sm hover:bg-ocean/90",
        variant === "secondary" &&
          "border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800",
        variant === "ghost" &&
          "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function NumberField({
  label,
  description,
  error,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  description?: string;
  error?: string;
}) {
  const id = props.id ?? props.name;

  return (
    <label className="block" htmlFor={id}>
      <span className="flex items-center justify-between gap-3 text-sm font-medium text-zinc-900 dark:text-zinc-100">
        <span>{label}</span>
        {description ? (
          <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400">
            {description}
          </span>
        ) : null}
      </span>
      <input
        id={id}
        type="number"
        min={0}
        step="0.1"
        inputMode="decimal"
        className={cn(
          "mt-2 h-11 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-900 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-ocean focus:ring-2 focus:ring-ocean/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100",
          error && "border-coral focus:border-coral focus:ring-coral/20"
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error ? (
        <span id={`${id}-error`} className="mt-1 block text-xs text-coral">
          {error}
        </span>
      ) : null}
    </label>
  );
}

export function Panel({
  children,
  className,
  title,
  action
}: {
  children: ReactNode;
  className?: string;
  title?: string;
  action?: ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-lg border border-zinc-200 bg-white/88 p-5 shadow-panel backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/82",
        className
      )}
    >
      {title || action ? (
        <div className="mb-4 flex items-center justify-between gap-4">
          {title ? (
            <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              {title}
            </h2>
          ) : (
            <span />
          )}
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function StatCard({
  label,
  value,
  detail,
  icon
}: {
  label: string;
  value: string;
  detail: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {label}
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-md bg-zinc-100 text-ocean dark:bg-zinc-800 dark:text-solar">
          {icon}
        </span>
      </div>
      <div className="text-2xl font-semibold tracking-normal text-zinc-950 dark:text-white">
        {value}
      </div>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{detail}</p>
    </div>
  );
}
