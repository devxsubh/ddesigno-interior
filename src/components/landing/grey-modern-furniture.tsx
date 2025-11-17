import Image from "next/image";
import React from "react";
import img from "../../../public/assets/sofa.png";
import { Button } from "../ui/button";

export default function GreyModernFurniture() {
  return (
    <div className="relative ">
      <Button className="absolute text-xs left-[30%]   md:left-[44%]  transform  bg-[#AAFF00] text-black hover:bg-[#AAFF00]/90 font-semibold   md:text-lg h-auto">
        PLACE BULK ORDER
      </Button>
      <Image
        src={img}
        alt="Modern living room with marble walls"
        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
        width={800}
        height={300}
      />
    </div>
  );
}
