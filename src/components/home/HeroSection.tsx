import Link from "next/link";
import { Terminal, ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-32">
      {/* Background abstract lines */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-16">
        
        {/* Left text column - intentionally asymmetrical */}
        <div className="w-full md:w-3/5">
          <div className="inline-flex items-center gap-2 rounded-full border border-outline-variant/30 bg-surface-container-low/50 px-3 py-1 text-sm text-primary mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            KDevStartup Engine v2.0 Live
          </div>
          <h1 className="font-display text-5xl font-bold tracking-tight text-on-surface sm:text-7xl mb-6">
            Build for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Deep Space</span> scale.
          </h1>
          <p className="max-w-2xl text-lg text-on-surface-variant mb-10 leading-relaxed font-body">
            KDevStartup provides the command center for modern developers. Deploy distributed systems with zero-latency primitives and infinite horizontal scaling.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="#pricing" className="btn-luminous text-base flex items-center gap-2 px-6 py-3">
              Deploy to Edge <ArrowRight size={18} />
            </Link>
            <Link href="#" className="flex items-center gap-2 px-6 py-3 text-base font-semibold text-primary ghost-border rounded-md hover:bg-surface-container-low transition-colors">
              <Terminal size={18} />
              Read Documentation
            </Link>
          </div>
        </div>
        
        {/* Right visual column */}
        <div className="w-full md:w-2/5 hidden md:block">
          <div className="relative w-full aspect-square max-w-md mx-auto">
            {/* Abstract visual representations of nodes or a command center widget */}
            <div className="absolute inset-0 glass-card rounded-2xl p-6 ambient-shadow border border-outline-variant/20 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-error"></div>
                  <div className="h-3 w-3 rounded-full bg-secondary-container"></div>
                  <div className="h-3 w-3 rounded-full bg-primary/80"></div>
                </div>
                <div className="text-xs text-on-surface-variant font-mono">us-east-1</div>
              </div>
              <div className="flex-1 rounded-lg bg-surface-container-lowest p-4 font-mono text-sm text-on-surface-variant overflow-hidden">
                <p><span className="text-primary">~</span> kdev init cluster</p>
                <p className="text-outline mt-2">Provisioning nodes...</p>
                <p className="text-outline">Creating mesh network...</p>
                <p className="text-outline">Success! 12 nodes active.</p>
                <p className="mt-4"><span className="text-primary">~</span> kdev deploy --scale=inf</p>
                <div className="mt-4 h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-2/3 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
