import type { ReactNode } from "react"

import { CopyButton } from "./copy-button"

const steps: { title: string; body: ReactNode; code: string }[] = [
  {
    title: "Add the shadcn/ui components it uses",
    body: "The library imports these from your project. Skip any you already have.",
    code: "npx shadcn@latest add button input command popover badge separator",
  },
  {
    title: "Install the package",
    body: (
      <>
        It expects the usual shadcn/ui setup: the <code>@/</code> path alias and{" "}
        <code>cn</code> in <code>@/lib/utils</code>.
      </>
    ),
    code: "npm i react-generic-select",
  },
  {
    title: "Register it with Tailwind CSS v4",
    body: "Tailwind skips node_modules. Add this to your main CSS file and adjust the relative path.",
    code: '@source "../node_modules/react-generic-select/dist";',
  },
]

export function QuickStart() {
  return (
    <section id="quick-start" className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <h2 className="text-3xl font-semibold tracking-tight">Quick start</h2>
        <ol className="mt-10 space-y-8">
          {steps.map(({ title, body, code }, index) => (
            <li key={title} className="grid gap-4 lg:grid-cols-2 lg:gap-10">
              <div className="flex gap-4">
                <span className="text-primary font-mono text-sm leading-6">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-medium">{title}</h3>
                  <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                    {body}
                  </p>
                </div>
              </div>
              <div className="bg-code flex min-w-0 items-center self-start rounded-lg border pr-2">
                <code className="min-w-0 flex-1 px-4 py-3 font-mono text-[13px] leading-6 wrap-break-word">
                  {code}
                </code>
                <CopyButton text={code} label={`Copy step ${index + 1}`} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
