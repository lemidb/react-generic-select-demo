import { useState } from "react"
import { ArrowDown } from "lucide-react"
import { GenericSingleSelect } from "react-generic-select"

import { Button } from "@/components/ui/button"
import { employees } from "@/data/employees"
import { CodeBlock } from "./code-block"
import { GitHubIcon } from "./github-icon"
import { InstallCommand } from "./install-command"
import { links } from "./links"
import { VersionLink } from "./version-link"

const people = employees.slice(0, 50)

const snippet = `<GenericSingleSelect
  options={people}       // Person[]
  valueKey="id"          // keyof Person
  labelKey="name"
  value={personId}
  onValueChange={(id) => {
    setPersonId(id)      // string | null
  }}
/>`

export function Hero() {
  const [personId, setPersonId] = useState<string | null>("emp-0001")

  return (
    <section
      id="top"
      className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-24"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <VersionLink />
          <span className="text-muted-foreground text-sm">
            renderOption and multi-select type inference arrive in 0.3.0
          </span>
        </div>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          The select that knows your types
        </h1>
        <p className="text-muted-foreground mt-5 max-w-xl text-lg text-pretty">
          Pass your own objects and get back a typed value. Single and
          multi-select for shadcn/ui, with pagination, server search and custom
          rows that plug straight into TanStack Query.
        </p>
        <div className="mt-8">
          <InstallCommand />
        </div>
        <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
          <Button asChild size="lg">
            <a href="#demos">
              Jump to demos
              <ArrowDown />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={links.github}>
              <GitHubIcon />
              GitHub
            </a>
          </Button>
          <Button asChild size="lg" variant="ghost" className="px-4">
            <a href={links.npm}>npm</a>
          </Button>
        </div>
      </div>

      <div className="bg-card min-w-0 overflow-hidden rounded-xl border shadow-sm">
        <div className="space-y-3 p-5">
          <GenericSingleSelect
            options={people}
            valueKey="id"
            labelKey="name"
            value={personId}
            onValueChange={setPersonId}
            placeholder="Choose a person"
          />
          <p className="text-muted-foreground font-mono text-[13px]">
            personId = {JSON.stringify(personId)}
          </p>
        </div>
        <CodeBlock code={snippet} className="bg-code border-t p-5" />
      </div>
    </section>
  )
}
