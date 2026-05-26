"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Truck, 
  CheckCircle2, 
  Clock, 
  ChefHat, 
  MapPin, 
  Phone, 
  RefreshCcw,
  Package
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

const steps = [
  { label: "Pending", icon: Clock },
  { label: "Preparing", icon: ChefHat },
  { label: "Shipped", icon: Truck },
  { label: "Delivered", icon: CheckCircle2 },
];

export default function OrdersPage() {
  const currentStep = 1; // 1 = Preparing
  const progressValue = (currentStep / (steps.length - 1)) * 100;

  return (
    <div className="container mx-auto px-4 pt-32 pb-24 space-y-12">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl lg:text-5xl font-extrabold font-headline">Live Order Pulse</h1>
        <p className="text-muted-foreground max-w-lg mx-auto">Track your cravings in real-time as our chefs craft your meal.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-none bg-card overflow-hidden">
            <CardHeader className="bg-primary/5 border-b p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-muted-foreground">Order ID:</span>
                    <span className="font-bold">#QB-491204</span>
                    <Badge className="bg-primary hover:bg-primary">In Progress</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Placed on Oct 24, 2023 at 8:42 PM</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-bold">Est. Delivery</p>
                  <p className="text-2xl font-black text-primary">20 - 30 MIN</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-12">
              <div className="relative pt-8 pb-12">
                <Progress value={progressValue} className="h-2 bg-muted" />
                <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-1">
                  {steps.map((step, i) => (
                    <div key={i} className="flex flex-col items-center gap-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border-4 bg-background ${
                        i <= currentStep ? "border-primary text-primary" : "border-muted text-muted-foreground"
                      }`}>
                        <step.icon className="w-6 h-6" />
                      </div>
                      <span className={`text-xs font-bold ${i <= currentStep ? "text-foreground" : "text-muted-foreground"}`}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="font-bold flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Delivery Address
                  </h3>
                  <div className="p-4 rounded-2xl bg-muted/30 text-sm leading-relaxed">
                    Apt 4B, Shivaji Nagar, Pune<br/>
                    Maharashtra, 411005
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="font-bold flex items-center gap-2">
                    <Phone className="w-5 h-5 text-primary" />
                    Delivery Partner
                  </h3>
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/30">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                      MS
                    </div>
                    <div>
                      <p className="text-sm font-bold">Rahul Deshmukh</p>
                      <p className="text-xs text-muted-foreground">Fastest deliverer</p>
                    </div>
                    <Button variant="ghost" size="icon" className="ml-auto text-primary">
                      <Phone className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold font-headline">Order Details</h2>
            <Card className="border-none bg-card">
              <CardContent className="p-6 divide-y">
                {[
                  { name: "Special Misal Pav", qty: 2, price: 240 },
                  { name: "Classic Vada Pav", qty: 3, price: 90 },
                  { name: "Chilled Solkadhi", qty: 1, price: 60 },
                ].map((item, i) => (
                  <div key={i} className="py-4 flex items-center justify-between first:pt-0 last:pb-0">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center font-bold">
                        {item.qty}x
                      </div>
                      <p className="font-bold">{item.name}</p>
                    </div>
                    <p className="font-bold font-headline">₹{item.price.toFixed(0)}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-8">
           <Card className="border-none bg-card">
             <CardHeader>
               <CardTitle>Payment Summary</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Subtotal</span>
                 <span className="font-medium">₹390</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Delivery Fee</span>
                 <span className="font-medium text-green-500">FREE</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Packaging Fee</span>
                 <span className="font-medium">₹10</span>
               </div>
               <div className="pt-4 border-t flex justify-between items-end">
                 <div>
                   <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Total Amount</p>
                   <p className="text-3xl font-black text-primary">₹400</p>
                 </div>
                 <Badge variant="outline" className="mb-1 border-primary/20 bg-primary/5 text-primary">UPI</Badge>
               </div>
             </CardContent>
           </Card>

           <Card className="border-none bg-primary text-white overflow-hidden relative">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl -z-0" />
             <CardContent className="p-8 relative z-10 space-y-4">
                <RefreshCcw className="w-12 h-12 mb-4" />
                <h3 className="text-2xl font-bold font-headline">Order Again?</h3>
                <p className="text-primary-foreground/80">Loved these flavors? One-click reorder is available once this arrives.</p>
                <Link href="/menu">
                  <Button variant="secondary" className="w-full bg-white text-primary hover:bg-white/90 font-bold h-12">
                     Back to Menu
                  </Button>
                </Link>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}