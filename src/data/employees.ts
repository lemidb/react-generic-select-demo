import { createRandom } from "./random"

export type Employee = {
  id: string
  name: string
  email: string
  title: string
  department: string
  location: string
  status: "active" | "away" | "offline"
  yearsAtCompany: number
  team: { id: string; name: string }
}

const TOTAL = 2000

const seeds: [name: string, department: string, title: string][] = [
  ["John Smith", "Engineering", "Senior Software Engineer"],
  ["Emily Johnson", "Product", "Product Manager"],
  ["Michael Brown", "DevOps", "DevOps Engineer"],
  ["Sarah Davis", "QA", "QA Engineer"],
  ["David Wilson", "Engineering", "Frontend Developer"],
  ["Jennifer Miller", "Design", "UI/UX Designer"],
  ["Robert Taylor", "Engineering", "Backend Developer"],
  ["Jessica Anderson", "Marketing", "Marketing Manager"],
  ["William Thomas", "Engineering", "Full Stack Developer"],
  ["Amanda Martinez", "HR", "HR Manager"],
  ["Christopher Garcia", "Engineering", "Mobile Developer"],
  ["Elizabeth Rodriguez", "Finance", "Financial Analyst"],
  ["Daniel Lewis", "DevOps", "Site Reliability Engineer"],
  ["Megan Walker", "Product", "Product Designer"],
  ["James Hall", "Engineering", "Tech Lead"],
  ["Ashley Allen", "QA", "Senior QA Engineer"],
  ["Matthew Young", "Engineering", "Data Engineer"],
  ["Olivia King", "Sales", "Sales Manager"],
  ["Joshua Wright", "Engineering", "Cloud Architect"],
  ["Sophia Scott", "Engineering", "Machine Learning Engineer"],
  ["Andrew Green", "Operations", "Operations Manager"],
  ["Isabella Adams", "Engineering", "DevOps Specialist"],
  ["Ryan Nelson", "Support", "Technical Support Lead"],
  ["Grace Baker", "Engineering", "Software Engineer"],
  ["Kevin Carter", "Engineering", "Security Engineer"],
]

const firstNames = [
  "Abebe", "Aisha", "Amara", "Anika", "Arjun", "Astrid", "Ben", "Bianca",
  "Carlos", "Chen", "Chloe", "Daniela", "Dawit", "Diego", "Elena", "Elias",
  "Fatima", "Felix", "Freya", "Gabriel", "Hana", "Hassan", "Hiroshi", "Ines",
  "Ivan", "Jamal", "Jana", "Kai", "Kofi", "Lars", "Leila", "Liya", "Lucia",
  "Marco", "Maya", "Mei", "Nadia", "Noah", "Omar", "Priya", "Rafael", "Rosa",
  "Samuel", "Selam", "Sofia", "Tariq", "Tomas", "Yara", "Yuki", "Zoe",
]

const lastNames = [
  "Abate", "Ahmed", "Almeida", "Andersen", "Bekele", "Bianchi", "Chowdhury",
  "Costa", "Dubois", "Eriksen", "Fernandez", "Fischer", "Garcia", "Haddad",
  "Hansen", "Ito", "Ivanova", "Jensen", "Kamau", "Kaya", "Kebede", "Khan",
  "Kim", "Kowalski", "Larsen", "Lim", "Lopez", "Mbeki", "Mehta", "Meyer",
  "Moreau", "Nakamura", "Nguyen", "Novak", "Okafor", "Osei", "Park", "Patel",
  "Petrov", "Rahman", "Rossi", "Santos", "Schmidt", "Silva", "Singh",
  "Tadesse", "Tanaka", "Torres", "Weber", "Zhang",
]

const titlesByDepartment: Record<string, string[]> = {
  Engineering: ["Software Engineer", "Staff Engineer", "Frontend Developer", "Backend Developer"],
  Product: ["Product Manager", "Product Analyst"],
  Design: ["Product Designer", "UX Researcher"],
  DevOps: ["Site Reliability Engineer", "DevOps Engineer"],
  QA: ["QA Engineer", "Test Automation Engineer"],
  Sales: ["Account Executive", "Sales Manager"],
  Support: ["Support Engineer", "Customer Success Manager"],
}

const teamNames = ["Platform", "Growth", "Payments", "Mobile", "Insights", "Core"]
const locations = ["Addis Ababa", "Berlin", "Lisbon", "Nairobi", "New York", "Remote", "Singapore", "Toronto"]
const statuses: Employee["status"][] = ["active", "active", "active", "away", "offline"]

function buildEmployees(): Employee[] {
  const { pick, int } = createRandom(7)
  const departments = Object.keys(titlesByDepartment)

  const complete = (
    index: number,
    name: string,
    department: string,
    title: string
  ): Employee => {
    const team = int(0, teamNames.length - 1)
    return {
      id: `emp-${String(index + 1).padStart(4, "0")}`,
      name,
      email: `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@example.com`,
      title,
      department,
      location: pick(locations),
      status: pick(statuses),
      yearsAtCompany: int(0, 12),
      team: { id: `team-${team + 1}`, name: teamNames[team] },
    }
  }

  return Array.from({ length: TOTAL }, (_, index) => {
    const seed = seeds[index]
    if (seed) return complete(index, ...seed)

    // Walks the 50 x 50 name grid so that no full name repeats.
    const n = index - seeds.length
    const name = `${firstNames[n % 50]} ${lastNames[(Math.floor(n / 50) + n * 7) % 50]}`
    const department = pick(departments)
    return complete(index, name, department, pick(titlesByDepartment[department]))
  })
}

export const employees = buildEmployees()
