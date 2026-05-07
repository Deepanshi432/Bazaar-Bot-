import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface RecentSalesProps {
  sales: {
    id: string;
    customer: string;
    email: string;
    amount: number;
    product: string;
  }[];
}

export default function RecentSales({ sales }: RecentSalesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Recent Sales</CardTitle>
        <CardDescription>You made {sales.length} sales this month.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-8">
        {sales.map((sale, index) => (
          <div key={sale.id} className="flex items-center gap-4">
            <Avatar className="hidden h-9 w-9 sm:flex">
              <AvatarImage src={`https://picsum.photos/200/200?random=${20+index}`} alt="Avatar" />
              <AvatarFallback>{sale.customer.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <p className="text-sm font-medium leading-none">{sale.customer}</p>
              <p className="text-sm text-muted-foreground">{sale.email}</p>
            </div>
            <div className="ml-auto font-medium">+${sale.amount.toFixed(2)}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
