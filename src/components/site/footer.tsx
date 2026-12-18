import { links } from "./links"

export function Footer() {
  return (
    <footer className="border-t">
      <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:justify-between sm:px-6">
        <p>MIT licensed. Built by Lemi Melkamu.</p>
        <nav aria-label="Project links" className="flex flex-wrap gap-5">
          <a className="hover:text-foreground" href={links.github}>
            GitHub
          </a>
          <a className="hover:text-foreground" href={links.npm}>
            npm
          </a>
          <a className="hover:text-foreground" href={links.demoSource}>
            Demo source
          </a>
          <a className="hover:text-foreground" href={`${links.github}/issues`}>
            Report an issue
          </a>
        </nav>
      </div>
    </footer>
  )
}
