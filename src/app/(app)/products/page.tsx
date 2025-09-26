import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Package } from "lucide-react";

export default function ProductsPage() {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Products & Services</CardTitle>
        <CardDescription>Manage your master list of products and services.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 mb-4">
              <Package className="h-8 w-8 text-accent" />
          </div>
          <h3 className="text-xl font-semibold text-foreground">Feature Coming Soon</h3>
          <p className="mt-2 text-muted-foreground">
            This section will allow you to perform full CRUD operations on your product catalog.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
