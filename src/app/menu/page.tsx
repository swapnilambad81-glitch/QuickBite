"use client";

import { useState } from "react";
import { MOCK_PRODUCTS, CATEGORIES } from "@/lib/store";
import ProductCard from "@/components/menu/ProductCard";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = MOCK_PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 pt-32 pb-24 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase">
            <Utensils className="w-3 h-3" />
            Full Catalog
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold font-headline">Explore Our Menu</h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Sourced locally, cooked fresh, delivered fast. Choose from our wide selection of premium dishes.
          </p>
        </div>

        <div className="relative w-full md:w-80 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Search for dishes..." 
            className="pl-12 h-14 rounded-2xl bg-card border-none focus-visible:ring-primary shadow-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar">
        <Button variant="outline" size="icon" className="shrink-0 h-12 w-12 rounded-xl">
          <SlidersHorizontal className="w-5 h-5" />
        </Button>
        {CATEGORIES.map(category => (
          <Button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              "h-12 px-6 rounded-xl font-bold transition-all",
              activeCategory === category 
                ? "bg-primary text-white" 
                : "bg-card hover:bg-muted text-muted-foreground hover:text-foreground border-none"
            )}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-32 space-y-4 bg-muted/20 rounded-[2rem] border-2 border-dashed">
          <Utensils className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-2xl font-bold">No dishes found</h3>
          <p className="text-muted-foreground">Try adjusting your filters or search query.</p>
          <Button 
            variant="outline" 
            onClick={() => {setActiveCategory("All"); setSearchQuery("");}}
            className="mt-4"
          >
            Clear All Filters
          </Button>
        </div>
      )}
    </div>
  );
}