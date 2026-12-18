import type { ReactNode } from "react"
import { Blocks, Feather, ListEnd, Rows3, Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { CodeBlock } from "./code-block"

const inferenceSnippet = `type Product = { id: number; name: string }

<GenericSingleSelect
  options={products}
  valueKey="id"
  labelKey="title"
  //        ~~~~~ not a key of Product
  onValueChange={(id) => save(id)}
  //              ^ number | null
/>`

function Feature({
  title,
  icon,
  className,
  children,
}: {
  title: string
  icon?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn("bg-card rounded-xl border p-6", className)}>
      {icon && <div className="text-primary mb-4 [&_svg]:size-5">{icon}</div>}
      <h3 className="font-medium">{title}</h3>
      <p className="text-muted-foreground mt-2 text-sm leading-relaxed text-pretty">
        {children}
      </p>
    </div>
  )
}

export function Features() {
  return (
    <section id="features" className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance">
          The parts you would otherwise build on top of shadcn/ui
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-card grid min-w-0 overflow-hidden rounded-xl border md:col-span-2 lg:row-span-2 lg:grid-rows-[auto_1fr]">
            <div className="p-6">
              <h3 className="font-medium">Types follow your data</h3>
              <p className="text-muted-foreground mt-2 max-w-lg text-sm leading-relaxed">
                Your model is inferred from <code>options</code>, and the value
                you get back is inferred from <code>valueKey</code>. A wrong key
                is a compile error, in single and multi-select alike.
              </p>
            </div>
            <CodeBlock code={inferenceSnippet} className="bg-code border-t p-6" />
          </div>

          <Feature title="Infinite scroll" icon={<ListEnd />}>
            Give it a load function and a flag for more pages. It calls you when
            the list reaches the bottom.
          </Feature>
          <Feature title="Server or client search" icon={<Search />}>
            Handle <code>onSearchChange</code> for debounced server search, or
            leave it out and filter locally.
          </Feature>
          <Feature title="Custom rows" icon={<Rows3 />}>
            <code>renderOption</code> gives you the whole object, nested fields
            included. Render avatars, badges or anything else.
          </Feature>
          <Feature title="Your components, your theme" icon={<Blocks />}>
            It renders the shadcn/ui files already in your project, so your
            styles and dark mode apply as they are.
          </Feature>
          <Feature title="About 4 KB gzipped" icon={<Feather />}>
            That is the library itself. Your shadcn/ui components, icons and
            other dependencies are not counted.
          </Feature>
        </div>
      </div>
    </section>
  )
}
