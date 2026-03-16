import { PageShell } from "@/components/PageShell";

export default function CheckoutPage() {
  return (
    <PageShell title="Payment checkout" subtitle="Secure Stripe checkout with transparent pricing.">
      <div className="card mx-auto max-w-lg p-6">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>$42.00</span></div>
          <div className="flex justify-between"><span>Delivery fee</span><span>$6.00</span></div>
          <div className="flex justify-between"><span>Service fee</span><span>$2.52</span></div>
          <div className="mt-2 flex justify-between border-t border-zinc-200 pt-2 font-semibold"><span>Total</span><span>$50.52</span></div>
        </div>
        <button className="mt-6 w-full rounded-full bg-zinc-900 py-3 text-sm text-white">Pay with Stripe</button>
      </div>
    </PageShell>
  );
}
