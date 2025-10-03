"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useCart, formatCurrency } from "@/hooks/use-cart"
import { toast } from "@/hooks/use-toast"

export default function CartPage() {
  const { items, total, updateQty, removeItem, clear } = useCart()
  const [submitting, setSubmitting] = useState(false)
  const [customer, setCustomer] = useState({ name: "", email: "", address: "" })
  const router = useRouter()

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!items.length) return
    setSubmitting(true)
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: items.map(({ id, qty }) => ({ id, qty })), customer }),
      })
      if (!res.ok) {
        let msg = "Order failed"
        try {
          const err = await res.json()
          if (err?.error) msg = err.error
        } catch {}
        throw new Error(msg)
      }
      const data = await res.json()
      toast({
        title: "Order placed!",
        description: `Order #${data.orderId} • ${formatCurrency(data.total)}`,
      })
      clear()
      router.push(`/order-success?orderId=${encodeURIComponent(data.orderId)}`)
    } catch (err) {
      console.error("[v0] Checkout error:", (err as Error).message)
      toast({
        title: "There was a problem placing your order",
        description: (err as Error).message || "Please try again.",
        // destructive variant for visibility
        // will render with the project's toast styles
        variant: "destructive" as any,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="grid gap-6 md:grid-cols-3">
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle className="text-2xl">Your Cart</CardTitle>
        </CardHeader>
        <CardContent>
          {items.length === 0 ? (
            <p className="text-muted-foreground">Your cart is empty.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead className="hidden md:table-cell">Price</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead className="text-right">Subtotal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((i) => (
                  <TableRow key={i.id}>
                    <TableCell className="max-w-[240px]">
                      <div className="flex items-center gap-3">
                        <img
                          src={i.image || "/placeholder.svg"}
                          alt={i.name}
                          className="h-12 w-12 rounded object-cover"
                        />
                        <div className="min-w-0">
                          <div className="truncate">{i.name}</div>
                          <button
                            className="text-xs text-muted-foreground hover:underline"
                            onClick={() => removeItem(i.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{formatCurrency(i.price)}</TableCell>
                    <TableCell className="w-28">
                      <Input
                        type="number"
                        min={1}
                        value={i.qty}
                        onChange={(e) => updateQty(i.id, Number(e.target.value))}
                      />
                    </TableCell>
                    <TableCell className="text-right">{formatCurrency(i.price * i.qty)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Checkout</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Total</span>
            <span className="text-lg font-semibold">{formatCurrency(total)}</span>
          </div>

          <form className="space-y-3" onSubmit={handleCheckout}>
            <div className="space-y-1">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                required
                value={customer.name}
                onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                placeholder="Jane Doe"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                placeholder="jane@example.com"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                required
                value={customer.address}
                onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                placeholder="123 Main St"
              />
            </div>
            <Button type="submit" className="w-full" disabled={submitting || items.length === 0}>
              {submitting ? "Placing order…" : "Place order"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  )
}
