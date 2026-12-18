import { useState } from "react"
import { GenericSingleSelect } from "react-generic-select"

import { products, type Product } from "@/data/products"
import { Details, ExampleGrid, Field, ResultPanel, Segmented } from "@/demos/shared"
import { useInfiniteOptions } from "@/hooks/use-infinite-options"
import { fetchProducts } from "@/lib/api"

export function SearchModes() {
  const [mode, setMode] = useState<"server" | "client">("server")
  const [search, setSearch] = useState("")
  const [product, setProduct] = useState<Product | null>(null)

  const remote = useInfiniteOptions({
    queryKey: "products",
    fetchPage: fetchProducts,
    search,
    latency: 600,
  })

  const isServer = mode === "server"
  const options = isServer ? remote.options : products

  return (
    <ExampleGrid>
      <div className="space-y-5">
        <Field label="Product">
          <GenericSingleSelect
            options={options}
            valueKey="id"
            labelKey="name"
            value={product?.id}
            defaultValue={product ?? undefined}
            onValueChange={(id) =>
              setProduct(options.find((option) => option.id === id) ?? null)
            }
            placeholder="Search products"
            // With onSearchChange, you do the searching (debounced by 300 ms).
            // Without it, the component filters `options` locally.
            {...(isServer && {
              onSearchChange: setSearch,
              onLoadMore: remote.loadMore,
              hasNextPage: remote.hasNextPage,
              isFetchingNextPage: remote.isFetchingNextPage,
              isLoading: remote.isFetching,
            })}
          />
        </Field>
        <Segmented
          label="Search runs on"
          value={mode}
          onChange={setMode}
          options={[
            { value: "server", label: "Server" },
            { value: "client", label: "Client" },
          ]}
        />
        <p className="text-muted-foreground text-sm">
          Try “lamp”, or “zzz” for the empty state.
        </p>
      </div>

      <ResultPanel title={isServer ? "Server search" : "Client search"}>
        <Details
          rows={[
            ["Term sent to server", isServer ? search || "(empty)" : "none"],
            ["Server matches", isServer ? remote.totalCount : "–"],
            ["Rows in memory", options.length],
            ["Selected", product?.name ?? "–"],
            ["Price", product ? `$${product.price.amount}` : "–"],
          ]}
        />
      </ResultPanel>
    </ExampleGrid>
  )
}
