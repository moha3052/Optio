interface PricingCardProps {
  name: string
  price: number
  features: string[]
  isCurrentPlan?: boolean
}

export default function PricingCard({ name, price, features, isCurrentPlan }: PricingCardProps) {
  return (
    <div className="rounded-lg border p-6">
      {/* TODO: Pricing card with Stripe checkout */}
      <h3>{name}</h3>
      <p>{price}/mo</p>
    </div>
  )
}
