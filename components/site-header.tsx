"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  const { count } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link href="/" className="font-semibold text-foreground text-balance">
          ShopLite
        </Link>
        <nav className="flex items-center gap-3">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            Products
          </Link>
          <Link href="/cart">
            <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
              <ShoppingCart className="h-4 w-4" />
              <span className="sr-only">Cart</span>
              <span aria-live="polite" aria-atomic="true" className="text-xs">
                {count}
              </span>
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
