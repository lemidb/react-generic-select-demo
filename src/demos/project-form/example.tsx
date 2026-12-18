import { useState, type FormEvent } from "react"
import { GenericMultiSelect, GenericSingleSelect } from "react-generic-select"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { employees } from "@/data/employees"
import { Avatar, ExampleGrid, Field, ResultPanel } from "@/demos/shared"

const people = employees.slice(0, 100)

type FormValues = {
  name: string
  ownerId: string | null
  memberIds: string[]
}

const emptyForm: FormValues = { name: "", ownerId: null, memberIds: [] }

function validate(values: FormValues) {
  return {
    name: values.name.trim() ? "" : "Enter a project name.",
    ownerId: values.ownerId ? "" : "Choose an owner.",
    memberIds: values.memberIds.length > 0 ? "" : "Add at least one member.",
  }
}

export function ProjectForm() {
  const [values, setValues] = useState(emptyForm)
  const [status, setStatus] = useState<"editing" | "invalid" | "created">("editing")
  const [formKey, setFormKey] = useState(0)

  const errors = validate(values)
  const visibleErrors =
    status === "invalid" ? errors : { name: "", ownerId: "", memberIds: "" }

  function update(patch: Partial<FormValues>) {
    setValues((current) => ({ ...current, ...patch }))
    if (status === "created") setStatus("editing")
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setStatus(Object.values(errors).some(Boolean) ? "invalid" : "created")
  }

  function handleReset() {
    setValues(emptyForm)
    setStatus("editing")
    // The multi-select owns its selection, so remount it to clear it.
    setFormKey((key) => key + 1)
  }

  return (
    <ExampleGrid>
      <form onSubmit={handleSubmit} noValidate className="space-y-2">
        <Field label="Project name" error={visibleErrors.name}>
          <Input
            aria-label="Project name"
            value={values.name}
            onChange={(event) => update({ name: event.target.value })}
            placeholder="Billing migration"
          />
        </Field>
        <Field label="Owner" error={visibleErrors.ownerId}>
          <GenericSingleSelect
            options={people}
            valueKey="id"
            labelKey="name"
            value={values.ownerId}
            onValueChange={(ownerId) => update({ ownerId })}
            placeholder="Choose an owner"
            renderOption={(person) => (
              <span className="flex min-w-0 items-center gap-3">
                <Avatar person={person} />
                <span className="truncate">{person.name}</span>
              </span>
            )}
          />
        </Field>
        <Field label="Members" error={visibleErrors.memberIds}>
          <GenericMultiSelect
            key={formKey}
            options={people}
            valueKey="id"
            getOptionLabel={(person) => person.name}
            onValueChange={(memberIds) => update({ memberIds })}
            maxCount={1}
            placeholder="Add members"
            className="min-h-11"
          />
        </Field>
        <div className="flex gap-2 pt-1">
          <Button type="submit">Create project</Button>
          <Button type="button" variant="outline" onClick={handleReset}>
            Reset
          </Button>
        </div>
      </form>

      <ResultPanel
        title={status === "created" ? "Project created" : "Form values"}
        className="md:h-full"
      >
        <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap">
          {JSON.stringify(values, null, 2)}
        </pre>
      </ResultPanel>
    </ExampleGrid>
  )
}
