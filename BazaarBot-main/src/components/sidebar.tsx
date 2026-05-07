"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  ShoppingBag,
  UserPlus,
  PenSquare,
  Palette,
} from "lucide-react";
import { Logo } from "./icons";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/products", icon: ShoppingBag, label: "Products" },
  { href: "/onboarding", icon: UserPlus, label: "Onboarding" },
  { href: "/content-generator", icon: PenSquare, label: "Content AI" },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2">
          <Palette className="w-6 h-6 text-primary" />
          <span className="font-headline text-lg font-bold text-primary">
            BazaarBot AI
          </span>
        </Link>
      </SidebarHeader>
      <SidebarMenu className="flex-1">
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href} passHref>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <div>
                  <item.icon />
                  <span>{item.label}</span>
                </div>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter>
        <div className="flex items-center gap-3 p-2">
           <Avatar>
            <AvatarImage src="https://picsum.photos/id/237/200/200" alt="Artisan" />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold truncate">Artisan User</span>
            <span className="text-xs text-muted-foreground truncate">artisan@example.com</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
