import type { ComponentType } from "react"
import {
  Database,
  FormInput,
  Rows3,
  Search,
  Tags,
  Users,
  type LucideIcon,
} from "lucide-react"

import employeesSource from "@/data/employees.ts?raw"
import productsSource from "@/data/products.ts?raw"
import projectsSource from "@/data/projects.ts?raw"
import skillsSource from "@/data/skills.ts?raw"
import hookSource from "@/hooks/use-infinite-options.ts?raw"

import { EmployeePicker } from "./employee-picker/example"
import employeePickerSource from "./employee-picker/example.tsx?raw"
import { ProjectForm } from "./project-form/example"
import projectFormSource from "./project-form/example.tsx?raw"
import { RichRows } from "./rich-rows/example"
import richRowsSource from "./rich-rows/example.tsx?raw"
import { SearchModes } from "./search-modes/example"
import searchModesSource from "./search-modes/example.tsx?raw"
import { SkillsPicker } from "./skills-picker/example"
import skillsPickerSource from "./skills-picker/example.tsx?raw"
import { TanStackQuery } from "./tanstack-query/example"
import tanStackQuerySource from "./tanstack-query/example.tsx?raw"

export interface Demo {
  id: string
  title: string
  summary: string
  description: string
  icon: LucideIcon
  Example: ComponentType
  /** Source files shown in the Code view. These are the files that run. */
  files: { name: string; code: string }[]
  /** What TypeScript infers from the model and `valueKey`. */
  inference: { model: string; valueKey: string; value: string }
}

/** Pulls one exported type out of a data file, so the model shown is the real one. */
function extractType(source: string, name: string) {
  const match = source.match(new RegExp(`export type ${name} = \\{[\\s\\S]*?\\n\\}`))
  if (!match) throw new Error(`Type ${name} not found`)
  return match[0]
}

const employeeModel = extractType(employeesSource, "Employee")
const hookFile = { name: "use-infinite-options.ts", code: hookSource }

export const demos: Demo[] = [
  {
    id: "employee-picker",
    title: "Large datasets",
    summary: "2,000 rows, loaded by page",
    description:
      "Open the list and keep scrolling. Each page loads as you reach the bottom, and the popover keeps its size at any page size or latency.",
    icon: Users,
    Example: EmployeePicker,
    files: [
      { name: "example.tsx", code: employeePickerSource },
      { name: "model.ts", code: employeeModel },
      hookFile,
    ],
    inference: { model: "Employee", valueKey: "id", value: "string | null" },
  },
  {
    id: "skills-picker",
    title: "Multi-select",
    summary: "Removable chips with overflow",
    description:
      "Pick as many as you like. You get the typed ids and, if you want them, the full objects.",
    icon: Tags,
    Example: SkillsPicker,
    files: [
      { name: "example.tsx", code: skillsPickerSource },
      { name: "model.ts", code: extractType(skillsSource, "Skill") },
      hookFile,
    ],
    inference: { model: "Skill", valueKey: "id", value: "string[]" },
  },
  {
    id: "rich-rows",
    title: "Custom rows",
    summary: "Avatars, status and badges",
    description:
      "renderOption hands you the full typed object for every row. Leave it out and rows fall back to the plain label.",
    icon: Rows3,
    Example: RichRows,
    files: [
      { name: "example.tsx", code: richRowsSource },
      { name: "model.ts", code: employeeModel },
    ],
    inference: { model: "Employee", valueKey: "id", value: "string | null" },
  },
  {
    id: "search-modes",
    title: "Server or client search",
    summary: "One prop decides",
    description:
      "Pass onSearchChange to search on your server. Leave it out and the component filters the options it already has.",
    icon: Search,
    Example: SearchModes,
    files: [
      { name: "example.tsx", code: searchModesSource },
      { name: "model.ts", code: extractType(productsSource, "Product") },
      hookFile,
    ],
    inference: { model: "Product", valueKey: "id", value: "number | null" },
  },
  {
    id: "tanstack-query",
    title: "TanStack Query",
    summary: "useInfiniteQuery, no adapter",
    description:
      "The props line up with what useInfiniteQuery returns. Scroll or search and watch the query state update.",
    icon: Database,
    Example: TanStackQuery,
    files: [
      { name: "example.tsx", code: tanStackQuerySource },
      { name: "model.ts", code: extractType(projectsSource, "Project") },
    ],
    inference: { model: "Project", valueKey: "id", value: "string | null" },
  },
  {
    id: "project-form",
    title: "In a form",
    summary: "Validation and reset",
    description:
      "Both selects in a plain React form. Submit it empty to see validation, then fill it in and reset.",
    icon: FormInput,
    Example: ProjectForm,
    files: [
      { name: "example.tsx", code: projectFormSource },
      { name: "model.ts", code: employeeModel },
    ],
    inference: { model: "Employee", valueKey: "id", value: "string | null" },
  },
]
