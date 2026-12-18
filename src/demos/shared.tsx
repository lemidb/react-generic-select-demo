import { useId, type ReactNode } from "react"

import type { Employee } from "@/data/employees"
import { cn } from "@/lib/utils"

export function ExampleGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-6 md:grid-cols-2">{children}</div>
}

export function Field({
  label,
  error,
  children,
}: {
  label: string
  /** Pass a string (even an empty one) to reserve space for a message. */
  error?: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <div role="group" aria-labelledby={id} className="min-w-0">
      <div id={id} className="mb-1.5 text-sm font-medium">
        {label}
      </div>
      {children}
      {error !== undefined && (
        <p role="alert" className="text-destructive mt-1 h-4 text-xs">
          {error}
        </p>
      )}
    </div>
  )
}

export function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
}) {
  return (
    <Field label={label}>
      <div className="bg-muted inline-flex rounded-md border p-0.5">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={cn(
              "focus-visible:ring-ring rounded-sm px-3 py-1 text-sm transition-colors outline-none focus-visible:ring-2",
              option.value === value
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </Field>
  )
}

export function ResultPanel({
  title,
  className,
  children,
}: {
  title: string
  className?: string
  children: ReactNode
}) {
  return (
    <section
      className={cn(
        "bg-background flex h-56 min-w-0 flex-col rounded-lg border",
        className
      )}
    >
      <h4 className="text-muted-foreground border-b px-4 py-2 text-sm">
        {title}
      </h4>
      <div className="min-h-0 flex-1 overflow-auto p-4 text-sm">{children}</div>
    </section>
  )
}

export function Details({ rows }: { rows: [label: string, value: ReactNode][] }) {
  return (
    <dl className="space-y-2">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4">
          <dt className="text-muted-foreground shrink-0">{label}</dt>
          <dd className="truncate text-right tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

const statusColor: Record<Employee["status"], string> = {
  active: "bg-primary",
  away: "bg-warning",
  offline: "bg-muted-foreground",
}

export function Avatar({ person }: { person: Employee }) {
  const initials = person.name
    .split(" ")
    .map((part) => part[0])
    .join("")

  return (
    <span className="bg-secondary text-secondary-foreground relative inline-flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-medium">
      {initials}
      <span
        title={person.status}
        className={cn(
          "border-popover absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2",
          statusColor[person.status]
        )}
      />
    </span>
  )
}
