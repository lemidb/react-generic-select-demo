import { employees } from "@/data/employees"
import { products } from "@/data/products"
import { projects } from "@/data/projects"
import { skills } from "@/data/skills"
import { createMockApi } from "@/lib/mock-api"

export const fetchEmployees = createMockApi(
  employees,
  (e) => `${e.name} ${e.title} ${e.department}`
)
export const fetchSkills = createMockApi(
  skills,
  (s) => `${s.name} ${s.category} ${s.level}`
)
export const fetchProducts = createMockApi(
  products,
  (p) => `${p.name} ${p.sku} ${p.category}`
)
export const fetchProjects = createMockApi(
  projects,
  (p) => `${p.name} ${p.status} ${p.lead.name}`
)
