import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"
import { GitHubIcon } from "./github-icon"
import { links } from "./links"

const sections = [
  { href: "#features", label: "Features" },
  { href: "#demos", label: "Demos" },
  { href: "#quick-start", label: "Quick start" },
]

export function Header() {
  return (
    <header className="bg-background/85 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <a href="#top" className="font-mono text-sm font-medium whitespace-nowrap">
          react-generic-select
        </a>
        <nav aria-label="Page" className="hidden gap-5 text-sm md:flex">
          {sections.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <Button asChild variant="ghost" size="icon">
            <a href={links.github} aria-label="GitHub repository">
              <GitHubIcon />
            </a>
          </Button>
          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
