import Link from "next/link";
import { Command, Globe, Code, MessageSquare } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest py-16 border-t border-outline-variant/20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:justify-start items-center gap-2 mb-6 md:mb-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container-highest text-on-surface">
              <Command size={18} />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-on-surface">
              KDevStartup
            </span>
          </div>
          
          <div className="flex justify-center flex-wrap gap-8 md:order-2">
            <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
              <Globe size={18} />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
              <Code size={18} />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
              <MessageSquare size={18} />
              <span className="sr-only">Discord</span>
            </Link>
          </div>
        </div>
        
        <div className="mt-12 flex flex-col md:flex-row md:items-center justify-between border-t border-outline-variant/10 pt-8 gap-4">
          <p className="text-center text-sm leading-5 text-on-surface-variant">
            &copy; 2024 KDEvStartup. Built for the deep space architect.
          </p>
          <div className="flex justify-center gap-6 text-sm text-on-surface-variant">
            <Link href="#" className="hover:text-on-surface transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-on-surface transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
