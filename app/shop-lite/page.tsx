"use client"

import useSWR from "swr"
import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Product = {
  id: string | number
  name?: string
  title?: string
  price?: number
  image?: string
  images?: string[]
  currency?: string
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function ShopLitePage() {
  const router = useRouter()
  const { data, error, isLoading } = useSWR<Product[]>("/api/products", fetcher)

  // Simple client-side guard: redirect to /login if not "logged in"
  React.useEffect(() => {
    const authed = typeof window !== "undefined" && window.localStorage.getItem("auth_user")
    if (!authed) {
      router.replace("/login")
    }
  }, [router])

  return (
    <main className="container mx-auto max-w-6xl px-4 py-6">
      <section className="mb-6 rounded-lg bg-muted p-4 sm:p-6">
        <h1 className="text-balance text-2xl font-semibold sm:text-3xl">Shop Lite</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          A fast, minimal browsing experience. Perfect for quick shopping.
        </p>
      </section>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading products...</p>
      ) : error ? (
        <p className="text-sm text-destructive">Failed to load products. Please try again.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {(data ?? []).map((p) => {
            const title = p.name || p.title || "Product"
            const img = p.image || p.images?.[0] || "/modern-tech-product.png"
            const price = typeof p.price === "number" ? p.price : undefined
            return (
              <Card key={p.id} className="group overflow-hidden">
                <Link href={`/products/${p.id}`}>
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={img || "/placeholder.svg"}
                      alt={title}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>
                <CardHeader className="p-3">
                  <CardTitle className="line-clamp-2 text-sm font-medium">{title}</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-between p-3 pt-0">
                  <div className="text-sm font-semibold">
                    {price !== undefined ? `$${price.toFixed(2)}` : <span className="text-muted-foreground">—</span>}
                  </div>
                  <Button variant="secondary" size="sm" asChild>
                    <Link href={`/products/${p.id}`}>View</Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </main>
  )
}
