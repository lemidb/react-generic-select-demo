import { useMemo } from "react"
import { parse, render } from "sugar-high/core"
import * as typescript from "sugar-high/lang/typescript"

import { cn } from "@/lib/utils"

/** Highlights code that ships with this site. Never pass user input here. */
export function CodeBlock({ code, className }: { code: string; className?: string }) {
  const html = useMemo(
    () => render(parse(code.replace(/\r\n/g, "\n").trim(), typescript)),
    [code]
  )

  return (
    <pre
      tabIndex={0}
      className={cn(
        "focus-visible:ring-ring overflow-auto p-4 font-mono text-[13px] leading-6 outline-none focus-visible:ring-2 focus-visible:ring-inset",
        className
      )}
    >
      <code dangerouslySetInnerHTML={{ __html: html }} />
    </pre>
  )
}
