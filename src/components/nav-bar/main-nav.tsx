import React from "react";
// import { Button } from "../ui/button";
import MobileNav from "./mobile-nav";
import { routes } from "@/lib/route";
import Image from "next/image";
// import logo from "../../../public";

export default function MainNav() {
  return (
    <div className=" bg-dark md:h-[92px]  flex justify-between font-poppins  items-center p-4 ">
      <div className="md:hidden">
        <MobileNav />
      </div>
      <div className="text-2xl">
        <Image
          src="/icons/logo.svg"
          className="w-32"
          alt="logo"
          width={320}
          height={100}
        />
      </div>
      <div className="hidden md:block w-[1000px]">
        <ul className="flex items-center justify-between">
          {routes.map((route) => (
            <li key={route.name}>
              <a href={route.href}>{route.name}</a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        {/* <Button className=" border-none rounded-none py-1">sign up</Button> */}
      </div>
    </div>
  );
}
