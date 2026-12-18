import { useState } from "react"
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query"
import { GenericSingleSelect } from "react-generic-select"

import type { Project } from "@/data/projects"
import { Details, ExampleGrid, Field, ResultPanel } from "@/demos/shared"
import { fetchProjects } from "@/lib/api"

export function TanStackQuery() {
  const [project, setProject] = useState<Project | null>(null)
  const [search, setSearch] = useState("")

  const query = useInfiniteQuery({
    queryKey: ["projects", search],
    queryFn: ({ pageParam, signal }) =>
      fetchProjects({ page: pageParam, pageSize: 15, search, signal }),
    initialPageParam: 1,
    getNextPageParam: ({ page, totalPages }) =>
      page < totalPages ? page + 1 : undefined,
    placeholderData: keepPreviousData,
  })

  const options = query.data?.pages.flatMap((page) => page.items) ?? []

  return (
    <ExampleGrid>
      <Field label="Project">
        <GenericSingleSelect
          options={options}
          valueKey="id"
          labelKey="name"
          value={project?.id}
          defaultValue={project ?? undefined}
          onValueChange={(id) =>
            setProject(options.find((option) => option.id === id) ?? null)
          }
          onSearchChange={setSearch}
          onLoadMore={() => query.fetchNextPage({ cancelRefetch: false })}
          hasNextPage={query.hasNextPage}
          isFetchingNextPage={query.isFetchingNextPage}
          isLoading={query.isFetching}
          placeholder="Choose a project"
        />
      </Field>

      <ResultPanel title="Live query state">
        <Details
          rows={[
            ["queryKey", <code>{JSON.stringify(["projects", search])}</code>],
            ["fetchStatus", <code>{query.fetchStatus}</code>],
            ["Pages loaded", query.data?.pages.length ?? 0],
            ["hasNextPage", <code>{String(query.hasNextPage)}</code>],
            ["Project lead", project?.lead.name ?? "–"],
          ]}
        />
      </ResultPanel>
    </ExampleGrid>
  )
}
