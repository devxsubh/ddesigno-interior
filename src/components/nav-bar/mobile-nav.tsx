import React from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { routes } from "@/lib/route";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger>
        <Menu />
      </SheetTrigger>
      <SheetContent side="left" className=" bg-black border-none text-white">
        <SheetHeader>
          <SheetTitle>
            {" "}
            <div className="text-2xl text-white text-start">
              <span
                style={{ fontWeight: "900" }}
                className="text-primary font-black"
              >
                D
              </span>
              designo
            </div>
          </SheetTitle>
          <Separator className="bg-zinc-700" />

          <SheetDescription className="text-white text-start  flex flex-col gap-4 ">
            {routes.map((route) => (
              <Link key={route.name} href={route.href}>
                {route.name}
              </Link>
            ))}
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}
