"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  DollarSign, 
  Plus, 
  ArrowUpRight, 
  Package, 
  Clock,
  Wand2,
  Loader2
} from "lucide-react";
import { 
  Bar, 
  BarChart, 
  XAxis, 
  YAxis, 
  Tooltip,
} from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { adminAIMenuDescriptionGenerator } from "@/ai/flows/admin-ai-menu-description-generator";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const stats = [
  { label: "Total Revenue", value: "$42,582.00", icon: DollarSign, trend: "+12.5%", trendUp: true },
  { label: "Active Orders", value: "84", icon: ShoppingBag, trend: "+5.2%", trendUp: true },
  { label: "Total Customers", value: "1,240", icon: Users, trend: "+18.2%", trendUp: true },
  { label: "Growth", value: "24.5%", icon: TrendingUp, trend: "+4.1%", trendUp: true },
];

const salesData = [
  { name: "Mon", total: 1200 },
  { name: "Tue", total: 1800 },
  { name: "Wed", total: 1400 },
  { name: "Thu", total: 2400 },
  { name: "Fri", total: 3200 },
  { name: "Sat", total: 4100 },
  { name: "Sun", total: 3800 },
];

export default function AdminDashboard() {
  const [aiLoading, setAiLoading] = useState(false);
  const [generatedDesc, setGeneratedDesc] = useState("");
  const { toast } = useToast();

  const handleGenerateDescription = async () => {
    setAiLoading(true);
    try {
      const result = await adminAIMenuDescriptionGenerator({
        ingredients: ["Angus beef", "truffle mayo", "caramelized onions", "brioche bun"],
        tone: "luxurious and appetizing"
      });
      setGeneratedDesc(result.description);
      toast({ title: "AI Generated!", description: "Description created successfully." });
    } catch (err) {
      toast({ variant: "destructive", title: "AI Error", description: "Failed to generate description." });
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 pt-32 pb-24 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold font-headline">Command Center</h1>
          <p className="text-muted-foreground">Welcome back, Admin. Here's what's happening today.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="h-12 px-6">Export Data</Button>
          <Button className="bg-primary hover:bg-primary/90 h-12 px-6">
            <Plus className="w-5 h-5 mr-2" />
            Add New Item
          </Button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none bg-card hover:shadow-lg transition-shadow">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <stat.icon className="w-5 h-5" />
                </div>
                <div className={`flex items-center text-xs font-bold ${stat.trendUp ? "text-green-500" : "text-red-500"}`}>
                  <ArrowUpRight className="w-3 h-3 mr-1" />
                  {stat.trend}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold font-headline">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none bg-card">
          <CardHeader>
            <CardTitle>Sales Performance</CardTitle>
            <CardDescription>Revenue overview for the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
             <ChartContainer config={{ total: { label: "Revenue", color: "hsl(var(--primary))" } }}>
                <BarChart data={salesData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="total" fill="var(--color-total)" radius={[4, 4, 0, 0]} />
                </BarChart>
             </ChartContainer>
          </CardContent>
        </Card>

        <Card className="border-none bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1">
              <CardTitle>AI Content Hub</CardTitle>
              <CardDescription>Automate your menu copy.</CardDescription>
            </div>
            <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center text-secondary">
              <Wand2 className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 rounded-xl bg-muted/50 border space-y-3">
              <p className="text-xs font-bold uppercase text-muted-foreground">New Item Test: Truffle Burger</p>
              <Textarea 
                placeholder="Description will appear here..." 
                className="bg-transparent border-none resize-none h-32 focus-visible:ring-0 p-0 text-sm italic"
                value={generatedDesc}
                readOnly
              />
            </div>
            <Button 
              className="w-full bg-secondary hover:bg-secondary/90 h-12"
              onClick={handleGenerateDescription}
              disabled={aiLoading}
            >
              {aiLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Wand2 className="w-4 h-4 mr-2" />}
              Generate Copy
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="border-none bg-card">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { id: "#QB-1024", user: "Alice Johnson", items: 2, status: "Preparing", time: "2 min ago" },
                { id: "#QB-1023", user: "Bob Smith", items: 5, status: "Shipped", time: "15 min ago" },
                { id: "#QB-1022", user: "Charlie Davis", items: 1, status: "Delivered", time: "45 min ago" },
              ].map((order, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-background border flex items-center justify-center">
                      <Package className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{order.user}</p>
                      <p className="text-[10px] text-muted-foreground">{order.id} • {order.items} items</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-[10px] font-bold uppercase tracking-widest ${
                      order.status === "Preparing" ? "text-primary" : 
                      order.status === "Shipped" ? "text-blue-500" : "text-green-500"
                    }`}>
                      {order.status}
                    </div>
                    <p className="text-[10px] text-muted-foreground flex items-center justify-end">
                      <Clock className="w-3 h-3 mr-1" />
                      {order.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="link" className="w-full mt-4 text-primary">View All Orders</Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 border-none bg-card">
           <CardHeader>
             <CardTitle>Popular Categories</CardTitle>
             <CardDescription>Order distribution by food type.</CardDescription>
           </CardHeader>
           <CardContent className="h-[300px]">
             <div className="flex items-center justify-center h-full border-2 border-dashed rounded-3xl">
                <div className="text-center space-y-2">
                   <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto" />
                   <p className="text-muted-foreground">Category analytics view coming soon.</p>
                </div>
             </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}