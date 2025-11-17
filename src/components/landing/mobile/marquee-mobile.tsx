import Marquee from "@/components/ui/marquee";
import React from "react";

const MarqueeMobileList = [
  "GET FREE DESIGN CONSULTATION",
  "HASSLE FREE PROJECT COMPLETION",
  "GET FREE DESIGN CONSULTATION",
  "HASSLE FREE PROJECT COMPLETION",
];
export default function MarqueeMobile() {
  return (
    <Marquee className="text-sm bg-[#AAFF00] mt-12 mb-6 ">
      {MarqueeMobileList.map((item, index) => (
        <span key={index} className=" text-black font-bold">
          {item} {"  "}|
        </span>
      ))}
    </Marquee>
  );
}
