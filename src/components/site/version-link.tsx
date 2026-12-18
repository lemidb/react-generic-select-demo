import { useQuery } from "@tanstack/react-query"
import { version as installedVersion } from "react-generic-select/package.json"

import { links } from "./links"

async function fetchLatestVersion({ signal }: { signal: AbortSignal }) {
  const response = await fetch(
    "https://registry.npmjs.org/react-generic-select/latest",
    { signal }
  )
  if (!response.ok) throw new Error(`npm registry returned ${response.status}`)
  const { version } = (await response.json()) as { version: string }
  return version
}

/** Latest version from npm. Shows the bundled version until (or unless) it loads. */
export function VersionLink() {
  const { data } = useQuery({
    queryKey: ["npm-version"],
    queryFn: fetchLatestVersion,
    staleTime: Infinity,
    retry: false,
  })

  return (
    <a
      href={links.npm}
      className="bg-card hover:border-ring inline-flex items-center gap-2 rounded-full border py-1 pr-3 pl-2.5 text-sm transition-colors"
    >
      <span className="bg-primary size-2 rounded-full" />
      npm
      <span className="text-muted-foreground inline-block min-w-13 font-mono text-[13px] tabular-nums">
        v{data ?? installedVersion}
      </span>
    </a>
  )
}
