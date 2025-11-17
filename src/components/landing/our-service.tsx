"use client";

import React from "react";
import { Card } from "../ui/card";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

export default function OurService() {
  const items = [
    {
      title: "Customized Storage Solutions",
      description:
        "Designing and installing bespoke storage solutions such as closets, wardrobes, and shelving units to maximize space and organization.",
      icon: "./icons/icon-1.png",
    },
    {
      title: "Wall Treatments",
      description:
        "Recommending and implementing wall treatments like wallpaper, paint techniques, accent walls, or paneling to add visual interest and texture to the space.",
      icon: "./icons/wall.png",
    },
    {
      title: "Flooring Options",
      description:
        "Suggesting different flooring materials such as hardwood, laminate, tiles, or carpets based on durability, style, and maintenance requirements.",
      icon: "./icons/icon2.png",
    },
    {
      title: "Window Treatments",
      description:
        "Offering options for curtains, blinds, shades, or shutters to provide privacy, light control, and aesthetic appeal to the rooms.",
      icon: "./icons/icon3.png",
    },
    {
      title: "Modular Kitchen Design",
      description:
        "Incorporating a well-thought-out layout, customized cabinet design, carefully selected appliances, premium countertop materials, and strategically placed lighting fixtures for a functional and stylish culinary space.",
      icon: "./icons/icon4.png",
    },
    {
      title: "Bathroom Design",
      description:
        "Implementing a thoughtfully planned layout, tailored cabinetry design, high-quality fixtures and fittings, luxurious countertop materials, and elegant lighting solutions to create a relaxing and sophisticated bathroom space.",
      icon: "./icons/icon5.png",
    },
    {
      title: "Outdoor Living Spaces",
      description:
        "Extending your services to outdoor areas by designing and furnishing patios, balconies, or gardens to create seamless indoor-outdoor living experiences.",
      icon: "./icons/icon6.png",
    },
    {
      title: "Smart Home Integration",
      description:
        "Incorporating smart home technology for lighting, temperature control, security systems, and entertainment to enhance convenience and functionality.",
      icon: "./icons/icon7.png",
    },
    {
      title: "Sustainable Design",
      description:
        "Promoting eco-friendly design practices by recommending energy-efficient appliances, sustainable materials, and green building techniques.",
      icon: "./icons/icon8.png",
    },
    {
      title: "Project Management",
      description:
        "Overseeing the implementation of the design plan, coordinating with contractors, and ensuring the project stays on track.",
      icon: "./icons/icon9.png",
    },
    {
      title: "Final Styling",
      description:
        "Adding finishing touches to the space, arranging decor, and styling to showcase the design in its best light.",
      icon: "./icons/icon10.png",
    },
  ];
  return (
    <div id="service" className=" p-3 md:p-8 md:hidden">
      <div className="text-4xl font-bold text-center text-pretty">
        Our<div className="text-primary  ">Service</div>
      </div>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 1000,
          }),
        ]}
        className=" mt-10"
      >
        <CarouselContent>
          {items.map((item, index) => (
            <CarouselItem className="h-fit" key={index}>
              <ItemCard item={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className=" mt-4 text-xs  text-center text-nowrap">
        All the furniture materials will be made in Commercial play.
        <br /> All the required furniture dimensions are in standard size.
      </div>
    </div>
  );
}

function ItemCard({
  item,
}: {
  item: {
    icon: string;
    title: string;
    description: string;
  };
}) {
  return (
    <Card className="bg-[#1a1a1a] border-none text-white  p-2 ">
      <div className=" flex gap-2">
        <div className="flex items-center justify-center">
          <div className=" bg-primary p-3 flex items-center justify-center h-fit  rounded-md">
            <Image
              src={item.icon}
              alt="Hero"
              width={100}
              height={100}
              className="object-cover w-20 h-30 transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>
        <div className="  w-full overflow-hidden">
          <div className="text-[15px] text-start font-bold text-primary">
            {item.title}
          </div>
          <div className="h-1 bg-primary w-full"></div>
          <div className=" font-thin mt-1 text-xs text-start ">
            {item.description}
          </div>
        </div>
      </div>
    </Card>
  );
}
