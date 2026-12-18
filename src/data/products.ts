import { createRandom } from "./random"

export type Product = {
  id: number
  name: string
  sku: string
  category: string
  price: { amount: number; currency: "USD" }
  inStock: boolean
}

const finishes = ["Matte", "Walnut", "Graphite", "Linen", "Brushed", "Recycled", "Compact", "Classic", "Studio", "Travel"]

const itemsByCategory: Record<string, string[]> = {
  Desk: ["Monitor Stand", "Desk Mat", "Cable Tray", "Pen Holder", "Laptop Riser"],
  Audio: ["Headphones", "Desk Speaker", "USB Microphone", "Earbuds"],
  Lighting: ["Task Lamp", "Light Bar", "Floor Lamp"],
  Input: ["Mechanical Keyboard", "Trackball", "Wireless Mouse", "Number Pad"],
  Storage: ["Drawer Unit", "Shelf", "File Box", "Wall Rack"],
}

function buildProducts(): Product[] {
  const { int } = createRandom(21)
  const items = Object.entries(itemsByCategory).flatMap(([category, names]) =>
    names.map((name) => ({ category, name }))
  )

  return finishes.flatMap((finish, f) =>
    items.map(({ category, name }, i) => {
      const id = f * items.length + i + 1
      return {
        id,
        name: `${finish} ${name}`,
        sku: `${category.slice(0, 2).toUpperCase()}-${1000 + id}`,
        category,
        price: { amount: int(12, 340), currency: "USD" as const },
        inStock: int(1, 10) > 2,
      }
    })
  )
}

export const products = buildProducts()
