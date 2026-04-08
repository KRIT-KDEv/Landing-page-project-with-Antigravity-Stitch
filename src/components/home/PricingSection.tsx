import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export function PricingSection() {
  const plans = [
    {
      name: "Basic",
      description: "For solo founders and weekend projects.",
      price: "$0",
      features: [
        "1 Cluster",
        "5GB Edge Storage",
        "Community Support"
      ],
      cta: "Start Free",
      popular: false,
    },
    {
      name: "Pro",
      description: "For growing startups that require scale.",
      price: "$49",
      features: [
        "Unlimited Clusters",
        "100GB Edge Storage",
        "24/7 Priority Support",
        "Advanced Auth Layers"
      ],
      cta: "Deploy Pro",
      popular: true,
    },
    {
      name: "Enterprise",
      description: "For planetary-scale infrastructure.",
      price: "Custom",
      features: [
        "Dedicated Hardware",
        "SOC2 Compliance",
        "Dedicated TAM",
        "Custom SLAs"
      ],
      cta: "Contact Sales",
      popular: false,
    }
  ];

  return (
    <section id="pricing" className="relative py-32 overflow-hidden bg-surface">
      {/* Background glow for pricing */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-20">
          <h2 className="font-display text-4xl font-bold tracking-tight text-on-surface sm:text-5xl">
            Scale as you <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">grow</span>
          </h2>
          <p className="mt-6 text-lg/8 text-on-surface-variant font-body mb-8">
            Flexible plans designed for solo founders, growing startups, and planetary-scale enterprises.
          </p>
        </div>

        <div className="mx-auto grid max-w-md grid-cols-1 gap-8 lg:max-w-7xl lg:grid-cols-3 lg:gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-3xl p-8 glass-card ${
                plan.popular 
                ? "bg-surface-container/60 shadow-2xl ambient-shadow py-10 lg:-mt-4" 
                : "bg-surface-container/40 mt-4"
              }`}
            >
              {/* Shimmering border effect for Popular plan */}
              {plan.popular && (
                <div className="absolute inset-0 rounded-3xl border border-transparent [background:linear-gradient(135deg,var(--color-primary),transparent)_border-box] [-webkit-mask:linear-gradient(#fff_0_0)_padding-box,linear-gradient(#fff_0_0)] [-webkit-mask-composite:destination-out] mask-composite-exclude opacity-50 z-[-1]"></div>
              )}
              
              {plan.popular && (
                <div className="mb-6 flex">
                  <span className="inline-flex rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                    Recommended
                  </span>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="font-display text-2xl font-bold text-on-surface">{plan.name}</h3>
                <p className="mt-2 text-sm text-on-surface-variant h-10">{plan.description}</p>
              </div>
              
              <div className="mb-8 flex items-baseline gap-x-2">
                <span className="text-5xl font-bold tracking-tight text-on-surface">{plan.price}</span>
                {plan.price !== "Custom" && <span className="text-on-surface-variant">/month</span>}
              </div>
              
              <ul className="mb-8 flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3 text-sm text-on-surface-variant items-center">
                    <CheckCircle2 className="h-5 w-5 flex-none text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Link
                href="#"
                className={`block w-full rounded-md px-3 py-3 text-center text-sm font-semibold transition-all ${
                  plan.popular
                    ? "btn-luminous"
                    : "ghost-border text-on-surface hover:bg-surface-container-highest"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
