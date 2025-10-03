import { notFound } from "next/navigation"
import { products } from "@/data/products"
import { Separator } from "@/components/ui/separator"
import { formatCurrency } from "@/hooks/use-cart"
import { AddToCart } from "./private-add-to-cart"

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id)
  if (!product) return notFound()

  return (
    <article className="grid gap-6 md:grid-cols-2">
      <div>
        <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full rounded-md object-cover" />
      </div>
      <div className="space-y-4">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold text-balance">{product.name}</h1>
          <p className="text-muted-foreground">{product.category}</p>
        </header>

        <p className="text-pretty">{product.description}</p>

        <Separator />

        <div className="flex items-center justify-between">
          <span className="text-xl font-medium">{formatCurrency(product.price)}</span>
          <AddToCart id={product.id} name={product.name} price={product.price} image={product.image} />
        </div>
      </div>
    </article>
  )
}
