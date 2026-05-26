import Hero from "@/components/home/Hero";
import ProductCard from "@/components/menu/ProductCard";
import AIRecommendations from "@/components/menu/AIRecommendations";
import { MOCK_PRODUCTS } from "@/lib/store";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, UtensilsCrossed } from "lucide-react";

export default function Home() {
  const featuredProducts = MOCK_PRODUCTS.filter(p => p.isPopular);

  return (
    <div className="space-y-24 pb-24">
      <Hero />

      <div className="container mx-auto px-4">
        <AIRecommendations />
      </div>

      <section className="container mx-auto px-4 space-y-12">
        <div className="flex flex-col sm:flex-row items-end justify-between gap-4">
          <div className="space-y-4 text-center sm:text-left">
            <h2 className="text-4xl font-bold font-headline">Popular Bites</h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Our most ordered items this week. Hand-picked for maximum satisfaction.
            </p>
          </div>
          <Link href="/menu">
            <Button variant="ghost" className="text-primary hover:text-primary/80 font-bold group">
              Explore Full Menu
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="bg-card border rounded-[3rem] p-12 lg:p-20 overflow-hidden relative">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 blur-[100px] -z-10" />
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-extrabold leading-tight">Join the <br/><span className="text-primary">QuickBite</span> Community</h2>
              <p className="text-muted-foreground text-xl">
                Unlock exclusive rewards, faster checkout, and personalized recommendations with a QuickBite account.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-primary h-14 px-8 rounded-full text-lg">Create Account</Button>
                <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-lg">Learn Rewards</Button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-background/50 backdrop-blur-md p-6 rounded-3xl border border-border/50">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-4">
                    <UtensilsCrossed className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-lg">Wide Variety</h4>
                  <p className="text-sm text-muted-foreground">100+ Dishes</p>
                </div>
                <div className="bg-background/50 backdrop-blur-md p-6 rounded-3xl border border-border/50 translate-x-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-4">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-lg">Fast Delivery</h4>
                  <p className="text-sm text-muted-foreground">Avg 25 min</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                 <div className="bg-background/50 backdrop-blur-md p-6 rounded-3xl border border-border/50">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-4">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-lg">Live tracking</h4>
                  <p className="text-sm text-muted-foreground">Real-time pulse</p>
                </div>
                <div className="bg-background/50 backdrop-blur-md p-6 rounded-3xl border border-border/50 translate-x-4">
                  <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-500 mb-4">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-lg">24/7 Support</h4>
                  <p className="text-sm text-muted-foreground">Always here</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}