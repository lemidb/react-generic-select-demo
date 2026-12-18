import { useState } from "react"

import { cn } from "@/lib/utils"
import { CopyButton } from "./copy-button"

const commands = {
  npm: "npm i react-generic-select",
  pnpm: "pnpm add react-generic-select",
  yarn: "yarn add react-generic-select",
}

type Manager = keyof typeof commands
const managers = Object.keys(commands) as Manager[]

export function InstallCommand() {
  const [manager, setManager] = useState<Manager>("npm")
  const command = commands[manager]

  return (
    <div className="bg-card w-full max-w-md rounded-lg border">
      <div className="flex gap-1 border-b px-2 pt-1.5">
        {managers.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === manager}
            onClick={() => setManager(name)}
            className={cn(
              "focus-visible:ring-ring -mb-px rounded-t-sm border-b-2 px-2.5 py-1.5 text-sm transition-colors outline-none focus-visible:ring-2",
              name === manager
                ? "border-primary text-foreground"
                : "text-muted-foreground hover:text-foreground border-transparent"
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2 py-2 pr-2 pl-4">
        <code className="overflow-x-auto font-mono text-sm whitespace-nowrap">
          {command}
        </code>
        <CopyButton text={command} label="Copy install command" />
      </div>
    </div>
  )
}
