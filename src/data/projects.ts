import { employees } from "./employees"
import { createRandom } from "./random"

export type Project = {
  id: string
  name: string
  status: "planned" | "in progress" | "shipped"
  openIssues: number
  lead: { id: string; name: string }
}

const subjects = [
  "Billing", "Onboarding", "Search", "Notifications", "Analytics", "Permissions",
  "Audit Log", "Checkout", "Mobile App", "Design System", "Data Export",
  "Integrations", "Localization", "Reporting", "Webhooks",
]
const efforts = [
  "Redesign", "Migration", "v2", "Performance", "Accessibility", "Rollout",
  "API", "Automation", "Cleanup", "Beta",
]
const statuses: Project["status"][] = ["planned", "in progress", "shipped"]

function buildProjects(): Project[] {
  const { int, pick } = createRandom(42)
  return efforts.flatMap((effort, e) =>
    subjects.map((subject, s) => {
      const lead = pick(employees)
      return {
        id: `prj-${String(e * subjects.length + s + 1).padStart(3, "0")}`,
        name: `${subject} ${effort}`,
        status: pick(statuses),
        openIssues: int(0, 48),
        lead: { id: lead.id, name: lead.name },
      }
    })
  )
}

export const projects = buildProjects()
