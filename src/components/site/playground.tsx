import { useEffect, useRef, useState } from "react"
import * as Tabs from "@radix-ui/react-tabs"

import { demos, type Demo } from "@/demos"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"
import { CodeBlock } from "./code-block"
import { CopyButton } from "./copy-button"

function demoFromHash() {
  const id = window.location.hash.slice(1)
  return demos.find((demo) => demo.id === id)?.id
}

function Inference({ model, valueKey, value }: Demo["inference"]) {
  return (
    <p className="text-muted-foreground min-h-18 border-t px-5 py-3 font-mono text-[13px] leading-6 sm:min-h-0 sm:px-6">
      <span className="text-foreground">{model}</span>
      {" + "}
      <span className="whitespace-nowrap">valueKey="{valueKey}"</span>
      {" → "}
      <span className="text-primary whitespace-nowrap">{value}</span>
    </p>
  )
}

function DemoPanel({ demo }: { demo: Demo }) {
  const [view, setView] = useState("preview")
  const [fileName, setFileName] = useState(demo.files[0].name)
  const file = demo.files.find(({ name }) => name === fileName) ?? demo.files[0]
  const { Example } = demo

  // Both views share one grid cell, so switching never changes the height.
  const viewClass = "col-start-1 row-start-1 min-w-0 outline-none data-[state=inactive]:invisible"

  return (
    <Tabs.Root
      value={view}
      onValueChange={setView}
      className="bg-card flex h-full flex-col overflow-hidden rounded-xl border"
    >
      <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
        <div className="min-h-32 sm:min-h-18">
          <h3 className="text-lg font-medium">{demo.title}</h3>
          <p className="text-muted-foreground mt-1 max-w-lg text-sm leading-relaxed">
            {demo.description}
          </p>
        </div>
        <Tabs.List
          aria-label="View"
          className="bg-muted inline-flex shrink-0 self-start rounded-md border p-0.5"
        >
          {["preview", "code"].map((name) => (
            <Tabs.Trigger
              key={name}
              value={name}
              className="text-muted-foreground hover:text-foreground data-[state=active]:bg-background data-[state=active]:text-foreground focus-visible:ring-ring rounded-sm px-3 py-1 text-sm capitalize transition-colors outline-none focus-visible:ring-2 data-[state=active]:shadow-xs"
            >
              {name}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </div>

      <div className="grid min-h-[39.5rem] flex-1 md:min-h-[25rem]">
        <Tabs.Content
          forceMount
          value="preview"
          inert={view !== "preview"}
          className={cn(viewClass, "p-5 sm:p-6")}
        >
          <Example />
        </Tabs.Content>
        <Tabs.Content
          forceMount
          value="code"
          inert={view !== "code"}
          className={cn(viewClass, "bg-code relative")}
        >
          <div className="absolute inset-0 flex flex-col">
            <div className="flex items-center gap-1 border-b px-3 py-1.5">
              <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
                {demo.files.map(({ name }) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={name === file.name}
                    onClick={() => setFileName(name)}
                    className={cn(
                      "focus-visible:ring-ring rounded-sm px-2 py-1 font-mono text-[13px] whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-inset",
                      name === file.name
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <CopyButton text={file.code} label={`Copy ${file.name}`} />
            </div>
            <CodeBlock key={file.name} code={file.code} className="min-h-0 flex-1" />
          </div>
        </Tabs.Content>
      </div>

      <Inference {...demo.inference} />
    </Tabs.Root>
  )
}

export function Playground() {
  const [active, setActive] = useState(() => demoFromHash() ?? demos[0].id)
  const sectionRef = useRef<HTMLElement>(null)
  const tabListRef = useRef<HTMLDivElement>(null)
  const isDesktop = useMediaQuery("(min-width: 64rem)")

  useEffect(() => {
    const openFromHash = () => {
      const id = demoFromHash()
      if (!id) return
      setActive(id)
      sectionRef.current?.scrollIntoView()
    }
    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    return () => window.removeEventListener("hashchange", openFromHash)
  }, [])

  // On small screens the tab list scrolls sideways; keep the active tab visible.
  useEffect(() => {
    const list = tabListRef.current
    const tab = list?.querySelector<HTMLElement>('[data-state="active"]')
    if (!list || !tab) return
    const offset = tab.getBoundingClientRect().left - list.getBoundingClientRect().left
    list.scrollTo({
      left: list.scrollLeft + offset - (list.clientWidth - tab.offsetWidth) / 2,
    })
  }, [active])

  function select(id: string) {
    setActive(id)
    // replaceState keeps the link shareable without scrolling or adding history.
    window.history.replaceState(null, "", `#${id}`)
  }

  return (
    <section id="demos" ref={sectionRef} className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <h2 className="text-3xl font-semibold tracking-tight">Try it</h2>
        <p className="text-muted-foreground mt-3">
          Six working examples against a simulated API. The Code view shows the
          exact file that is running. They use version 0.3.0, which is not on
          npm yet.
        </p>

        <Tabs.Root
          value={active}
          onValueChange={select}
          orientation={isDesktop ? "vertical" : "horizontal"}
          className="mt-10 grid gap-4 lg:grid-cols-[15rem_1fr] lg:gap-6"
        >
          <Tabs.List
            ref={tabListRef}
            aria-label="Demos"
            className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {demos.map(({ id, title, summary, icon: Icon }) => (
              <Tabs.Trigger
                key={id}
                value={id}
                className="group text-muted-foreground hover:text-foreground data-[state=active]:bg-accent data-[state=active]:text-foreground focus-visible:ring-ring flex shrink-0 items-start gap-3 rounded-lg px-3 py-2 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset lg:py-2.5"
              >
                <Icon className="group-data-[state=active]:text-primary mt-0.5 size-4 shrink-0" />
                <span>
                  <span className="block text-sm font-medium whitespace-nowrap">
                    {title}
                  </span>
                  <span className="text-muted-foreground mt-0.5 hidden text-[13px] lg:block">
                    {summary}
                  </span>
                </span>
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {demos.map((demo) => (
            <Tabs.Content
              key={demo.id}
              value={demo.id}
              className="min-w-0 outline-none"
            >
              <DemoPanel demo={demo} />
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  )
}
