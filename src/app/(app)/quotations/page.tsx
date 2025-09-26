import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function QuotationsPage() {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Quotations</CardTitle>
        <CardDescription>Create, manage, and track your customer quotations.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 mb-4">
              <FileText className="h-8 w-8 text-accent" />
          </div>
          <h3 className="text-xl font-semibold text-foreground">Feature Coming Soon</h3>
          <p className="mt-2 text-muted-foreground">
            Soon you'll be able to create quotations with flexible line items and AI suggestions.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
