"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/icons/logo";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300",
        isScrolled ? "bg-background/80 backdrop-blur-sm border-b" : "bg-transparent"
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-foreground">
            Two Meerkats
          </span>
        </Link>
        <nav className="flex items-center gap-6">
           <a href="#faq" className="hidden md:inline-block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">FAQ</a>
           <a href="#pricing" className="hidden md:inline-block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
          <Button asChild>
            <a href="#order">Order Now</a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
