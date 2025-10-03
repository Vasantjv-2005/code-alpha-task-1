import { NextResponse } from "next/server"
import { products } from "@/data/products"

type Item = { id: string; qty: number }
type Customer = { name: string; email: string; address: string }

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) as { items?: Item[]; customer?: Customer } | null

    if (!body || !Array.isArray(body.items) || !body.items.length || !body.customer) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 })
    }

    // validate items and compute total
    let total = 0
    for (const i of body.items) {
      const product = products.find((p) => p.id === i.id)
      if (!product || i.qty <= 0) {
        return NextResponse.json({ error: "Invalid item" }, { status: 400 })
      }
      total += product.price * i.qty
    }

    const orderId =
      (globalThis.crypto && "randomUUID" in globalThis.crypto && globalThis.crypto.randomUUID()) ||
      `ord_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
    const createdAt = new Date().toISOString()

    // In a real app, save to a DB and trigger payment here.
    return NextResponse.json({
      orderId,
      createdAt,
      total,
      currency: "USD",
    })
  } catch (e) {
    return NextResponse.json({ error: "Server error creating order" }, { status: 500 })
  }
}
