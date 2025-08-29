
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  FileText,
  Home,
  LayoutGrid,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/syllabus", icon: BookOpen, label: "Syllabus" },
  { href: "/notes", icon: FileText, label: "Notes" },
  { href: "/quizzes", icon: LayoutGrid, label: "Quizzes" },
  { href: "/profile", icon: Settings, label: "Profile" },
];

export default function MainNav({ isMobile = false }) {
  const pathname = usePathname();

  const navLinkClasses = (href: string) =>
    cn(
      "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
      { "bg-muted text-primary": pathname === href },
      { "justify-start text-base": isMobile },
      { "text-sm": !isMobile }
    );

  return (
    <nav className={cn("grid items-start gap-2", { "px-2 text-sm font-medium lg:px-4": !isMobile })}>
      {navItems.map(({ href, icon: Icon, label }) => (
        <Link key={label} href={href} className={navLinkClasses(href)}>
          <Icon className="h-4 w-4" />
          {label}
        </Link>
      ))}
    </nav>
  );
}
