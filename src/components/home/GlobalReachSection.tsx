import { MapPin, Shield } from "lucide-react";

export function GlobalReachSection() {
  return (
    <section className="py-32 bg-surface-container-low border-y border-outline-variant/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-on-surface sm:text-5xl mb-8">
              Global reach without the <br/> global complexity.
            </h2>
            <div className="space-y-12 mt-12">
              <div className="flex gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-display text-xl font-bold text-on-surface">35+ Global Regions</h4>
                  <p className="mt-2 text-on-surface-variant leading-relaxed">
                    Deploy your code within 10ms of your users, no matter where they are in the galaxy.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary-container text-secondary">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-display text-xl font-bold text-on-surface">Zero-Trust by Default</h4>
                  <p className="mt-2 text-on-surface-variant leading-relaxed">
                    Every connection is encrypted and verified using short-lived cryptographic tokens.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full bg-surface-container-highest rounded-3xl overflow-hidden ghost-border">
            {/* Visual placeholder for a global map / network graphic */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--color-surface-container-highest)_0%,var(--color-surface-container-lowest)_100%)]"></div>
            
            {/* Animated node connections (simulated with CSS dots out of pure laziness / brevity) */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-[30%] left-[20%] w-2 h-2 rounded-full bg-primary shadow-[0_0_15px_var(--color-primary)] animate-pulse"></div>
              <div className="absolute top-[60%] left-[40%] w-2 h-2 rounded-full bg-primary shadow-[0_0_15px_var(--color-primary)] animate-pulse" style={{ animationDelay: '1s'}}></div>
              <div className="absolute top-[40%] left-[70%] w-2 h-2 rounded-full bg-primary shadow-[0_0_15px_var(--color-primary)] animate-pulse" style={{ animationDelay: '0.5s'}}></div>
              
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <path d="M 20% 30% Q 30% 60% 40% 60%" stroke="var(--color-primary)" strokeWidth="1" fill="none" strokeDasharray="4 4" className="opacity-50" />
                <path d="M 40% 60% Q 55% 20% 70% 40%" stroke="var(--color-primary)" strokeWidth="1" fill="none" strokeDasharray="4 4" className="opacity-50" />
              </svg>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
