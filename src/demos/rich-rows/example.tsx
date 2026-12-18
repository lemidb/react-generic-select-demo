import { useState } from "react"
import { GenericSingleSelect } from "react-generic-select"

import { Badge } from "@/components/ui/badge"
import { employees } from "@/data/employees"
import { Avatar, Details, ExampleGrid, Field, ResultPanel } from "@/demos/shared"

const people = employees.slice(0, 200)

export function RichRows() {
  const [reviewerId, setReviewerId] = useState<string | null>("emp-0004")
  const reviewer = people.find((person) => person.id === reviewerId)

  return (
    <ExampleGrid>
      <Field label="Reviewer">
        <GenericSingleSelect
          options={people}
          valueKey="id"
          labelKey="name"
          value={reviewerId}
          onValueChange={setReviewerId}
          placeholder="Choose a reviewer"
          // `person` is inferred as Employee, nested fields included.
          renderOption={(person) => (
            <span className="flex min-w-0 flex-1 items-center gap-3">
              <Avatar person={person} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{person.name}</span>
                <span className="text-muted-foreground block truncate text-xs">
                  {person.title}
                </span>
              </span>
              <Badge variant="outline">{person.team.name}</Badge>
            </span>
          )}
        />
      </Field>

      <ResultPanel title="Selected reviewer">
        <Details
          rows={[
            ["Name", reviewer?.name ?? "–"],
            ["Email", reviewer?.email ?? "–"],
            ["Team", reviewer?.team.name ?? "–"],
            ["Status", reviewer?.status ?? "–"],
            ["Years here", reviewer?.yearsAtCompany ?? "–"],
          ]}
        />
      </ResultPanel>
    </ExampleGrid>
  )
}
