"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ListDisplayOptions() {
  // Navigation
  const pathname = usePathname();

  // Variables
  const options = [
    {
      label: "Page Controls",
      href: "/",
    },
    {
      label: "Infinite Scroll",
      href: "/scroll",
    },
  ];

  return (
    <div className="flex gap-4 justify-center">
      {options.map((option) => (
        <Button asChild key={option.href} variant={pathname === option.href ? "default" : "secondary"}>
          <Link href={option.href}>{option.label}</Link>
        </Button>
      ))}
    </div>
  );
}
