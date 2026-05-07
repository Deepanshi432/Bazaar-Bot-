"use client";
import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";

const pathToTitle: { [key: string]: string } = {
  "/dashboard": "Dashboard",
  "/products": "Products",
  "/onboarding": "Artisan Onboarding",
  "/content-generator": "AI Content Generator",
};

export default function Header() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  
  // Find the title for the current path, including dynamic paths
  const title = Object.keys(pathToTitle).find(key => pathname.startsWith(key)) 
                ? pathToTitle[Object.keys(pathToTitle).find(key => pathname.startsWith(key))!]
                : "BazaarBot AI";

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
      {isMobile && <SidebarTrigger />}
      <h1 className="text-lg font-semibold md:text-2xl font-headline">{title}</h1>
    </header>
  );
}
