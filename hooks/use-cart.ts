"use client"

import useSWR from "swr"

export type CartItem = {
  id: string
  name: string
  price: number
  image: string
  qty: number
}

type CartState = { items: CartItem[] }

const STORAGE_KEY = "cart-v1"

function loadCart(): CartState {
  if (typeof window === "undefined") return { items: [] }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { items: [] }
    const parsed = JSON.parse(raw) as CartState
    if (!Array.isArray(parsed.items)) return { items: [] }
    return parsed
  } catch {
    return { items: [] }
  }
}

function saveCart(state: CartState) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

const cartFetcher = async (): Promise<CartState> => loadCart()

export function useCart() {
  const { data, mutate } = useSWR<CartState>("cart", cartFetcher, {
    fallbackData: { items: [] },
    revalidateOnFocus: false,
  })

  const items = data?.items ?? []
  const count = items.reduce((sum, i) => sum + i.qty, 0)
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  const setItems = (next: CartItem[]) => {
    const nextState = { items: next }
    saveCart(nextState)
    mutate(nextState, { revalidate: false })
  }

  const addItem = (item: Omit<CartItem, "qty">, qty = 1) => {
    const found = items.find((i) => i.id === item.id)
    if (found) {
      setItems(items.map((i) => (i.id === item.id ? { ...i, qty: i.qty + qty } : i)))
    } else {
      setItems([...items, { ...item, qty }])
    }
  }

  const updateQty = (id: string, qty: number) => {
    if (qty <= 0) return removeItem(id)
    setItems(items.map((i) => (i.id === id ? { ...i, qty } : i)))
  }

  const removeItem = (id: string) => {
    setItems(items.filter((i) => i.id !== id))
  }

  const clear = () => setItems([])

  return { items, count, total, addItem, updateQty, removeItem, clear }
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount)
}
