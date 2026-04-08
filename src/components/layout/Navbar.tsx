import Link from "next/link";
import { Command } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
            <Command size={18} />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-on-surface">
            KDevStartup
          </span>
        </div>
        <div className="hidden md:flex gap-8">
          <Link href="#features" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">
            Features
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">
            Pricing
          </Link>
          <Link href="#" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">
            Documentation
          </Link>
          <Link href="#" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">
            Company
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="#" className="hidden md:block text-sm font-medium text-on-surface hover:text-primary transition-colors">
            Log in
          </Link>
          <Link 
            href="#pricing"
            className="btn-luminous text-sm"
          >
            Deploy Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
