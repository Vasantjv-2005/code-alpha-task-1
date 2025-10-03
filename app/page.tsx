import { products } from "@/data/products"
import { ProductCard } from "@/components/product-card"

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="bg-muted rounded-xl p-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold text-balance">Everyday essentials, thoughtfully made</h1>
          <p className="text-sm text-muted-foreground">Browse our curated selection and get fast, secure checkout.</p>
        </header>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} image={p.image} />
        ))}
      </div>
    </section>
  )
}
