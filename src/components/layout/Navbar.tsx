"use client";

import Link from "next/link";
import { ShoppingBag, Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const logoImage = PlaceHolderImages.find(img => img.id === 'vada-pav')?.imageUrl || 'https://picsum.photos/seed/vadapav/100/100';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300",
      scrolled ? "bg-background/80 backdrop-blur-md border-b" : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center overflow-hidden transition-transform group-hover:scale-110">
            <Image 
              src={logoImage} 
              alt="QuickBite Logo" 
              width={40} 
              height={40} 
              className="object-cover h-full w-full"
            />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight">
            Quick<span className="text-primary">Bite</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
          <Link href="/menu" className="text-sm font-medium hover:text-primary transition-colors">Menu</Link>
          <Link href="/orders" className="text-sm font-medium hover:text-primary transition-colors">Orders</Link>
          <Link href="/admin/dashboard" className="text-sm font-medium hover:text-primary transition-colors">Admin</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Search className="w-5 h-5" />
          </Button>
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-secondary">
                  {cartCount}
                </Badge>
              )}
            </Button>
          </Link>
          <div className="hidden sm:flex h-8 w-[1px] bg-border mx-2" />
          <Link href="/login" className="hidden sm:block">
            <Button variant="ghost" size="sm">Login</Button>
          </Link>
          <Link href="/register" className="hidden sm:block">
            <Button className="bg-primary hover:bg-primary/90">Sign Up</Button>
          </Link>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background">
              <div className="flex flex-col gap-6 pt-10">
                <Link href="/" className="text-lg font-semibold border-b pb-2">Home</Link>
                <Link href="/menu" className="text-lg font-semibold border-b pb-2">Menu</Link>
                <Link href="/orders" className="text-lg font-semibold border-b pb-2">Orders</Link>
                <Link href="/admin/dashboard" className="text-lg font-semibold border-b pb-2">Admin Dashboard</Link>
                <div className="mt-auto space-y-4">
                  <Button className="w-full bg-primary">Sign Up</Button>
                  <Button variant="outline" className="w-full">Login</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}