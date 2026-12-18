import { useState } from "react"
import { GenericSingleSelect } from "react-generic-select"

import type { Employee } from "@/data/employees"
import { Details, ExampleGrid, Field, ResultPanel, Segmented } from "@/demos/shared"
import { useInfiniteOptions } from "@/hooks/use-infinite-options"
import { fetchEmployees } from "@/lib/api"

export function EmployeePicker() {
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [search, setSearch] = useState("")
  const [pageSize, setPageSize] = useState(20)
  const [latency, setLatency] = useState(400)

  const { options, totalCount, loadMore, hasNextPage, isFetching, isFetchingNextPage } =
    useInfiniteOptions({
      queryKey: "employees",
      fetchPage: fetchEmployees,
      search,
      pageSize,
      latency,
    })

  return (
    <ExampleGrid>
      <div className="space-y-5">
        <Field label="Employee">
          <GenericSingleSelect
            options={options}
            valueKey="id"
            labelKey="name"
            value={employee?.id}
            // Keeps the label visible when the selected row's page isn't loaded.
            defaultValue={employee ?? undefined}
            onValueChange={(id) =>
              setEmployee(options.find((option) => option.id === id) ?? null)
            }
            onSearchChange={setSearch}
            onLoadMore={loadMore}
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            isLoading={isFetching}
            placeholder="Choose an employee"
          />
        </Field>
        <Segmented
          label="Rows per page"
          value={pageSize}
          onChange={setPageSize}
          options={[10, 20, 50].map((n) => ({ value: n, label: String(n) }))}
        />
        <Segmented
          label="Simulated latency"
          value={latency}
          onChange={setLatency}
          options={[
            { value: 0, label: "None" },
            { value: 400, label: "400 ms" },
            { value: 1500, label: "1.5 s" },
          ]}
        />
      </div>

      <ResultPanel title={`${options.length} of ${totalCount} rows loaded`}>
        <Details
          rows={[
            ["Id", employee?.id ?? "–"],
            ["Name", employee?.name ?? "–"],
            ["Title", employee?.title ?? "–"],
            ["Department", employee?.department ?? "–"],
            ["Location", employee?.location ?? "–"],
          ]}
        />
      </ResultPanel>
    </ExampleGrid>
  )
}
