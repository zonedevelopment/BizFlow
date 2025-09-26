import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="grid gap-4 md:gap-8">
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Dashboard</CardTitle>
          <CardDescription>
            An overview of your business performance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-xl font-semibold text-foreground">Welcome to BizFlow!</h3>
            <p className="mt-2 text-muted-foreground">
              Your business management journey starts here.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              More widgets and reports are coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
