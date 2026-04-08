import { Terminal, Network, Zap } from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      title: "CLI First",
      description: "Full-spectrum command line interface that integrates directly with your existing CI/CD pipelines. No GUI required for power users.",
      icon: <Terminal className="h-6 w-6 text-primary" />,
    },
    {
      title: "Mesh Networking",
      description: "Built-in service mesh that handles service discovery, load balancing, and encrypted traffic without configuration overhead.",
      icon: <Network className="h-6 w-6 text-primary" />,
    },
    {
      title: "Edge Analytics",
      description: "Real-time telemetry processed at the edge, providing sub-second insights into your global application health.",
      icon: <Zap className="h-6 w-6 text-primary" />,
    },
  ];

  return (
    <section id="features" className="py-32 bg-surface-container-low pb-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="max-w-2xl text-left mb-20">
          <h2 className="font-display text-4xl font-bold tracking-tight text-on-surface sm:text-5xl">
            Architected for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Velocity</span>
          </h2>
          <p className="mt-6 text-lg/8 text-on-surface-variant font-body">
            Forget about managing infrastructure. Our low-level primitives give you the power of a dedicated ops team with a single command.
          </p>
        </div>

        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col rounded-2xl bg-surface-container-highest p-8 transition-transform hover:-translate-y-1"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-lowest">
                {feature.icon}
              </div>
              <h3 className="font-display text-xl font-semibold leading-7 text-on-surface mb-4">
                {feature.title}
              </h3>
              <p className="flex-1 text-base leading-7 text-on-surface-variant">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
