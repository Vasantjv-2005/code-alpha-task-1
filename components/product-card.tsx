"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { useCart, formatCurrency } from "@/hooks/use-cart"

type Props = {
  id: string
  name: string
  price: number
  image: string
}

export function ProductCard({ id, name, price, image }: Props) {
  const { addItem } = useCart()

  const onAdd = () => {
    addItem({ id, name, price, image }, 1)
  }

  return (
    <Card className="h-full flex flex-col transition-shadow hover:shadow-md">
      <CardHeader className="p-0">
        <Link href={`/products/${id}`} className="block">
          <AspectRatio ratio={4 / 3}>
            <img
              src={image || "/placeholder.svg"}
              alt={name}
              className="h-full w-full rounded-t-md object-cover"
              loading="lazy"
            />
          </AspectRatio>
        </Link>
      </CardHeader>
      <CardContent className="flex-1 space-y-1 p-4">
        <Link href={`/products/${id}`} className="hover:underline">
          <CardTitle className="text-base">{name}</CardTitle>
        </Link>
        <p className="text-sm text-muted-foreground">{formatCurrency(price)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" onClick={onAdd}>
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  )
}
