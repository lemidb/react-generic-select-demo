import { useState } from "react"
import { GenericMultiSelect } from "react-generic-select"

import type { Skill } from "@/data/skills"
import { Field, ResultPanel } from "@/demos/shared"
import { useInfiniteOptions } from "@/hooks/use-infinite-options"
import { fetchSkills } from "@/lib/api"

export function SkillsPicker() {
  const [skillIds, setSkillIds] = useState<string[]>([])
  const [selected, setSelected] = useState<Skill[]>([])
  const [search, setSearch] = useState("")

  const { options, loadMore, hasNextPage, isFetching, isFetchingNextPage } =
    useInfiniteOptions({
      queryKey: "skills",
      fetchPage: fetchSkills,
      search,
    })

  return (
    <div className="space-y-6">
      <Field label="Skills">
        <GenericMultiSelect
          options={options}
          valueKey="id"
          getOptionLabel={(skill) => skill.name}
          onValueChange={setSkillIds}
          // Optional: also receive the full objects, not just their ids.
          setAlternativeValue={(skills = []) => setSelected(skills)}
          maxCount={3}
          onSearchChange={setSearch}
          onLoadMore={loadMore}
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          isLoading={isFetching}
          placeholder="Add skills"
          // Room for wrapped chips, so adding one never moves the page.
          className="min-h-30 sm:min-h-11"
        />
      </Field>

      <ResultPanel title={`${skillIds.length} selected`}>
        {selected.length === 0 ? (
          <p className="text-muted-foreground">
            Select a few skills. Past three, the chips collapse into a count.
          </p>
        ) : (
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {selected.map((skill) => (
              <li key={skill.id} className="flex justify-between gap-4">
                <span className="truncate">{skill.name}</span>
                <span className="text-muted-foreground shrink-0">
                  {skill.category}, {skill.level.toLowerCase()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </ResultPanel>
    </div>
  )
}
