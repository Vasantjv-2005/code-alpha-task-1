"use client"

import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"

export function AddToCart(props: { id: string; name: string; price: number; image: string }) {
  const { addItem } = useCart()
  return <Button onClick={() => addItem(props, 1)}>Add to cart</Button>
}
