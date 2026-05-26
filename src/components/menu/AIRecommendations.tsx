"use client";

import { useState } from "react";
import { Sparkles, Loader2, ThumbsUp, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { customerAIDishRecommendations, CustomerAIDishRecommendationsOutput } from "@/ai/flows/customer-ai-dish-recommendations";

export default function AIRecommendations() {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<CustomerAIDishRecommendationsOutput | null>(null);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const result = await customerAIDishRecommendations({
        userId: "user_123",
        pastOrders: [
          {
            orderId: "ord_1",
            orderDate: new Date().toISOString(),
            dishes: [{ dishName: "Flame Burger", quantity: 1, price: 12.99 }]
          }
        ],
        preferences: "I love spicy food and authentic flavors"
      });
      setRecommendations(result);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-primary/5 border border-primary/10 rounded-[2rem] p-8 lg:p-12 mb-16 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] -z-10" />
      
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase">
              <Sparkles className="w-3 h-3" />
              Flavor Assistant
            </div>
            <h2 className="text-3xl font-bold font-headline">AI-Powered Picks For You</h2>
            <p className="text-muted-foreground">Based on your past favorites and flavor preferences.</p>
          </div>
          
          <Button 
            onClick={fetchRecommendations} 
            disabled={loading}
            className="bg-primary hover:bg-primary/90 text-white"
          >
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
            Get Smart Recommendations
          </Button>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-40 bg-muted animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : recommendations ? (
          <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
            {recommendations.recommendations.map((rec, i) => (
              <Card key={i} className="bg-card border-none hover:translate-y-[-4px] transition-transform">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <ThumbsUp className="w-4 h-4" />
                    </div>
                    <h3 className="font-bold text-lg">{rec.dishName}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed italic">
                    "{rec.reason}"
                  </p>
                  <Button variant="link" className="p-0 h-auto text-primary text-xs group">
                    Add to order <ChevronRight className="ml-1 w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 space-y-4 bg-background/40 border border-dashed rounded-3xl">
             <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-muted-foreground" />
             </div>
             <p className="text-muted-foreground max-w-xs mx-auto">
               Click the button above to discover personalized pairings generated specifically for your palate.
             </p>
          </div>
        )}
      </div>
    </section>
  );
}