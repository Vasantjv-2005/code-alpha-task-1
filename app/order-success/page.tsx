export default function OrderSuccessPage({
  searchParams,
}: {
  searchParams: { orderId?: string }
}) {
  const orderId = searchParams?.orderId
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-semibold">Thank you!</h1>
      <p className="text-muted-foreground">
        Your order has been placed successfully{orderId ? ` (Order #${orderId})` : ""}. You will receive a confirmation
        email shortly.
      </p>
    </section>
  )
}
