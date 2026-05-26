"use client";

import { Product } from "@/lib/types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toast } = useToast();

  const handleAddToCart = () => {
    toast({
      title: "Added to Cart!",
      description: `${product.name} has been added to your bag.`,
    });
  };

  return (
    <Card className="group overflow-hidden border-none bg-card hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 h-full flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image 
          src={product.imageUrl} 
          alt={product.name} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          data-ai-hint={product.name.toLowerCase()}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {product.isPopular && (
          <Badge className="absolute top-3 left-3 bg-secondary hover:bg-secondary text-[10px] font-bold uppercase tracking-wider">
            Popular
          </Badge>
        )}
        
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-black/50 backdrop-blur-md rounded-lg text-white text-xs font-bold">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
          {product.rating}
        </div>
      </div>

      <CardContent className="p-4 flex-grow space-y-2">
        <div className="flex justify-between items-start">
          <h3 className="font-headline font-bold text-lg leading-tight group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <span className="font-headline font-bold text-primary">${product.price.toFixed(2)}</span>
        </div>
        <p className="text-muted-foreground text-xs line-clamp-2">
          {product.description}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button 
          onClick={handleAddToCart}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-10 group/btn"
        >
          <ShoppingBag className="w-4 h-4 mr-2 group-hover/btn:-translate-y-0.5 transition-transform" />
          Add to Bag
        </Button>
        <Button variant="outline" size="icon" className="h-10 w-10 shrink-0">
          <Plus className="w-5 h-5" />
        </Button>
      </CardFooter>
    </Card>
  );
}