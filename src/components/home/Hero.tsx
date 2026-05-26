
import { Button as UIButton } from "@/components/ui/button";
import { ArrowRight, Star, Clock, ChefHat } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-maharashtra');

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 -z-10 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Authentic Maharashtrian Flavors
          </div>

          <h1 className="text-5xl lg:text-7xl leading-tight font-extrabold font-headline">
            Tradition <span className="gradient-text">Served</span> with Love.
          </h1>

          <p className="text-muted-foreground text-lg max-w-lg leading-relaxed">
            From the spicy Misal Pav of Kolhapur to the sweet Puran Poli of Pune, experience the true soul of Maharashtra delivered to your doorstep.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/menu">
              <UIButton size="lg" className="h-14 px-8 bg-primary hover:bg-primary/90 text-lg group">
                Order Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </UIButton>
            </Link>
            <Link href="/menu">
              <UIButton size="lg" variant="outline" className="h-14 px-8 text-lg">
                View Menu
              </UIButton>
            </Link>
          </div>

          <div className="flex items-center gap-8 pt-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                <Star className="w-5 h-5 text-secondary fill-secondary" />
              </div>
              <div>
                <p className="font-bold">4.9/5</p>
                <p className="text-xs text-muted-foreground">User Rating</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-bold">25 min</p>
                <p className="text-xs text-muted-foreground">Avg. Delivery</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative animate-fade-in [animation-delay:200ms]">
          <div className="relative w-full aspect-square max-w-lg mx-auto">
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden rotate-3 shadow-2xl border-8 border-background z-10">
              <Image 
                src={heroImage?.imageUrl || 'https://picsum.photos/seed/maharashtra/1200/800'} 
                alt="Delicious Maharashtrian Food" 
                fill 
                className="object-cover"
                data-ai-hint="maharashtrian food"
              />
            </div>
            <div className="absolute inset-0 bg-primary rounded-[2.5rem] -rotate-3 -z-10" />
            
            <div className="absolute -top-6 -right-6 bg-white dark:bg-card p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3 animate-bounce shadow-primary/20">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                <ChefHat className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold">Grandma's Secret Recipes</p>
                <p className="text-[10px] text-muted-foreground">Pure & Authentic</p>
              </div>
            </div>

            <div className="absolute -bottom-10 -left-10 bg-white dark:bg-card p-4 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-primary/20 backdrop-blur-md">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background overflow-hidden relative">
                    <Image src={`https://picsum.photos/seed/${i+50}/100/100`} alt="user" fill className="object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold">25k+ Local Foodies</p>
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
