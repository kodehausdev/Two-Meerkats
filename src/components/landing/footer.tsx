import { Logo } from "@/components/icons/logo";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-secondary py-8">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Logo className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg font-bold">Two Meerkats</span>
        </div>
        <p className="text-sm text-muted-foreground text-center md:text-left">© {new Date().getFullYear()} Two Meerkats. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
