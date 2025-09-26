import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Settings</CardTitle>
        <CardDescription>Manage your organization details and application preferences.</CardDescription>
      </CardHeader>
      <CardContent>
         <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 mb-4">
              <Settings className="h-8 w-8 text-accent" />
          </div>
          <h3 className="text-xl font-semibold text-foreground">Feature Coming Soon</h3>
          <p className="mt-2 text-muted-foreground">
            Here you will be able to edit company info, upload logos, and set document formats.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
