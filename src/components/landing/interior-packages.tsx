"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "../ui/button";
import { ChevronDown } from "lucide-react";
import { PackageType, PackageDetailsType } from "@/types/interior-package-type";
import { Card } from "../ui/card";
import Autoplay from "embla-carousel-autoplay";
import PackageDetailsDialog from "./package-details-dialogs";

type InteriorPackagesProps = {
  title?: string;
  packages: PackageType[];
  className?: string;
  viewMore?: boolean;
};

export default function InteriorPackages({
  title = "Interior Packages",
  packages,
  className,
  viewMore,
}: InteriorPackagesProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    setIsMounted(true);
    setWindowWidth(window.innerWidth);
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  if (!isMounted) {
    return null;
  }

  const isMobile = windowWidth < 768;

  const PackageCard = ({ pkg }: { pkg: PackageType }) => (
    <div className="bg-zinc-900 rounded-lg overflow-hidden mt-7 md:mt-2 ">
      <div className="p-3 rounded-md">
        <div className="relative rounded-md">
          <Image
            src={pkg.image}
            alt={`${pkg.name} - ${pkg.name}`}
            width={400}
            height={300}
            className="w-full h-64 object-cover rounded-md"
          />
          <div className="absolute bottom-0 text-center left-0 w-full p-2 bg-gradient-to-t from-black/90 to-transparent rounded-md">
            <div className="text-[#AAFF00] text-sm md:text-base lg:text-lg font-semibold">
              Ready to Move {pkg.name}
            </div>
          </div>
        </div>
      </div>
      <div className="p-4 md:p-6 text-center">
        <div className="flex items-baseline gap-1 md:gap-2 mb-2 justify-center">
          <span className="text-white/80 text-xs md:text-sm">OFFER</span>
          <span className="text-white line-through text-sm md:text-base">
            {pkg.originalPrice}
          </span>
          <span className="text-[#AAFF00] font-bold text-lg md:text-xl">
            {pkg.discountedPrice}
          </span>
        </div>
        <p className="text-white/60 text-xs md:text-sm mb-3 md:mb-4 max-w-prose mx-auto">
          {pkg.description}
        </p>
        {!isMobile && (
          <PackageDetailsDialog packageDetails={pkg.packageDetails} />
        )}
        {viewMore && (
          <> {isMobile && <PackageDetails data={pkg.packageDetails} />}</>
        )}
      </div>
    </div>
  );

  return (
    <div className={cn("mt-12 p-2", className)}>
      <div className=" mx-auto">
        <h1 className="text-center text-2xl md:text-4xl font-bold md:mb-12">
          {title ? (
            <>
              <span className="text-[#AAFF00]">{title.split(" ")[0]}</span>
              <br />
              <span className="text-white">
                {title.split(" ").slice(1).join(" ")}
              </span>
            </>
          ) : (
            <span className="text-white">Interior Packages</span>
          )}
        </h1>

        {isMobile ? (
          <Carousel
            plugins={[
              Autoplay({
                delay: 2000,
                stopOnInteraction: true,
              }),
            ]}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full p-3 relative"
          >
            <CarouselContent>
              {packages.map((pkg, index) => (
                <CarouselItem
                  key={index}
                  className="basis-full sm:basis-1/2 md:basis-1/2 lg:basis-1/3"
                >
                  <PackageCard pkg={pkg} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 hover:text-white bg-zinc-800/70 border-zinc-800 hover:bg-zinc-800 hover:border-zinc-800" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 hover:text-white bg-zinc-800/70 border-zinc-800 hover:bg-zinc-800 hover:border-zinc-800" />
          </Carousel>
        ) : (
          <div className="flex mx-auto lg:max-w-[1500px] flex-col md:flex-row gap-3 justify-between items-center">
            {packages.map((pkg, index) => (
              <PackageCard key={index} pkg={pkg} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
function PackageDetails({ data }: { data: PackageDetailsType }) {
  const [visible, setVisible] = useState(true);

  return (
    <>
      <Button
        onClick={() => setVisible(!visible)}
        className="mt-4 text-lg font-bold"
      >
        View more <ChevronDown />
      </Button>
      <div className={`mt-4 ${visible ? "block" : "hidden"}`}>
        <div>
          <div className="flex  gap-2">
            <div className=" w-1/2">
              <div className=" text-start text-sm font-bold text-primary underline underline-offset-1">
                Entrance
              </div>
              <ul className="mt-2  text-xs">
                <li className="mb-1 text-start">
                  Safety Door{" "}
                  <span className="text-primary font-bold">
                    {data.entrance.safetyDoor}{" "}
                  </span>
                </li>
                <li className="mb-1 text-start">
                  Shoe Rack{" "}
                  <span className="text-primary font-bold">
                    {data.entrance.shoeRack}
                  </span>
                </li>
              </ul>
            </div>

            <div className="items-end">
              <Card className="bg-zinc-800 shadow-md rounded-[5px]   border-none text-white  p-2 mt-2 ">
                <div className=" text-xs font-bold ">
                  <span className="text-[#AAFF00] font-bold text-lg">
                    {data.packageType}
                  </span>{" "}
                  Package{" "}
                </div>
              </Card>
            </div>
          </div>
        </div>
        <div className=" mt-4">
          <div className="flex  gap-2">
            <div className="w-1/2  ">
              <div className=" text-start text-sm font-bold text-primary underline underline-offset-1">
                Living Room
              </div>
              <ul className="mt-4  text-[10px]">
                <li className="mb-1 text-start">
                  {data.livingRoom.display.type}
                  <span className="text-primary font-bold ml-1">
                    {data.livingRoom.display.dimensions}{" "}
                  </span>
                </li>
                <li className="mb-1 text-start">
                  {data.livingRoom.seating.option1.type} |
                  <span className="text-primary font-bold">
                    {data.livingRoom.seating.option1.configuration}{" "}
                  </span>
                </li>
                <li className="mb-1 text-start">
                  {data.livingRoom.furniture.type}
                  <span className="text-primary  ml-1 font-bold">
                    {data.livingRoom.furniture.note}{" "}
                  </span>
                </li>
              </ul>
            </div>
            <div className=" flex  items-center gap-1 justify-center">
              <div className="h-[1px] w-[15px] bg-primary"></div>
              <div className=" text-primary text-xs font-poppins font-bold italic">
                OR
              </div>
              <div className="h-[1px] w-[15px] bg-primary"></div>
            </div>

            <div className=" w-1/2  flex items-center justify-center">
              <div className=" text-[10px] text-start ">
                <span className="  ">
                  <span className="text-">
                    {" "}
                    {data.livingRoom.seating.option2.type}
                  </span>
                  <span className=" text-primary ml-1">
                    {data.livingRoom.seating.option2.range}
                  </span>
                </span>
                <span className=" text-primary ml-1">
                  {data.livingRoom.seating.option2.note}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="flex  gap-2 mt-3">
            <div className="w-1/2  ">
              <div className=" text-start text-sm font-bold text-primary underline underline-offset-1">
                Dining Area
              </div>
              <ul className=" mt-4  text-[10px]">
                <li className="mb-1 text-start">
                  {data.diningArea.option1.seating}
                </li>
                <li className="mb-1 text-start">
                  {data.diningArea.option1.table}
                </li>
              </ul>
            </div>
            <div className=" flex  items-center gap-1 justify-center">
              <div className="h-[1px] w-[15px] bg-primary"></div>
              <div className=" text-primary text-xs font-poppins font-bold italic">
                OR
              </div>
              <div className="h-[1px] w-[15px] bg-primary"></div>
            </div>
            <div className=" w-1/2  flex items-center justify-center">
              <div className=" text-[10px] text-start ">
                <span className="  ">
                  <span className="text-">
                    {" "}
                    {data.diningArea.option2.seating}
                  </span>
                  <span className=" text-primary ml-1">
                    {data.diningArea.option2.note}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className=" mt-4">
          <div className="flex  gap-2">
            <div className="w-1/2  ">
              <div className=" text-start text-sm font-bold text-primary underline underline-offset-1">
                Master Bedroom
              </div>
              <ul className="mt-4  text-[10px]">
                {data.masterBedroom.door?.type && (
                  <>
                    {data.masterBedroom.door?.type.length > 0 && (
                      <li className="mb-1 text-start">
                        {data.masterBedroom.door?.type}
                        <span className=" text-primary">
                          {data.masterBedroom.door?.dimensions}
                        </span>
                        {data.masterBedroom.door?.handle}
                      </li>
                    )}
                  </>
                )}

                <li className="mb-1 text-start">
                  {data.masterBedroom.bed?.type} |
                  <span className="text-primary font-bold">
                    {data.masterBedroom.bed?.dimensions}{" "}
                  </span>
                </li>
                <li className="mb-1 text-start">
                  {data.masterBedroom.headrest?.type}
                  <span className="text-primary  ml-1 font-bold">
                    {data.masterBedroom.headrest?.dimensions}{" "}
                  </span>
                  {data.masterBedroom.headrest?.note}
                </li>
                <li className="mb-1 text-start">
                  {data.masterBedroom.mattress}
                </li>
              </ul>
            </div>
            <div className=" flex  items-center gap-1 justify-center">
              <div className="h-[1px] w-[15px] bg-primary"></div>
              <div className=" text-primary text-xs font-poppins font-bold italic">
                OR
              </div>
              <div className="h-[1px] w-[15px] bg-primary"></div>
            </div>

            <div className=" w-1/2  flex items-center justify-center">
              <div className=" text-[10px] text-start ">
                <ul className="mt-4    text-[10px]">
                  <li className="mb-1 text-start">
                    {data.masterBedroom.furniture?.bookshelf}
                  </li>
                  <li className="mb-1 text-start">
                    {data.masterBedroom.furniture?.dressingTable}
                  </li>
                  <li className="mb-1 text-start">
                    {data.masterBedroom.furniture?.mattress}
                  </li>
                  <li className="mb-1 text-start">
                    {data.masterBedroom.furniture?.sideTable}
                  </li>
                  <li className="mb-1 text-start">
                    {data.masterBedroom.furniture?.studyTable}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className=" mt-4">
          <div className="flex  gap-2">
            <div className=" w-1/2">
              <div className=" text-start text-sm font-bold text-primary underline underline-offset-1">
                Modular Kitchen
              </div>
              <ul className="mt-2 text-xs">
                <li className="mb-1 text-start">
                  Bottom cabinet
                  <span className="text-primary font-bold ml-1">
                    {data.modularKitchen.cabinets.bottom.dimensions}{" "}
                  </span>
                </li>
                <li className="mb-1 text-start">
                  Top cabinets
                  <span className="text-primary font-bold ml-1">
                    {data.modularKitchen.cabinets.top.dimensions}
                  </span>
                </li>

                <li className="mb-1 text-start">
                  Hettich german made
                  <span className="text-primary font-bold ml-1">
                    {data.modularKitchen.hettich?.type}
                  </span>
                </li>
                <li className="mb-1 text-start">
                  {data.modularKitchen.equipment.hood}
                </li>
                <li className="mb-1 text-start">
                  Accessories :
                  <span className=" text-[10px] tracking-tight">
                    {data.modularKitchen.equipment.accessories}
                  </span>
                </li>
              </ul>
            </div>

            <div className=" flex  items-center gap-1 justify-center">
              <div className="h-[1px] w-[15px] bg-primary"></div>
              <div className=" text-primary text-xs font-poppins font-bold italic">
                OR
              </div>
              <div className="h-[1px] w-[15px] bg-primary"></div>
            </div>

            <div className="  w-1/2 flex items-center justify-center">
              <Card className="bg-zinc-800 shadow-md rounded-[4px]   border-none text-white  p-2 mt-2 ">
                <div className="  text-clip text-start text-[10px] leading-tight">
                  <div className="text-[#AAFF00] font-bold">Note</div>{" "}
                  <span className=" text-[10px] tracking-tight text-justify">
                    {data.notes.map((note, index) => (
                      <span key={index}>{note}</span>
                    ))}
                  </span>
                </div>
              </Card>
            </div>
          </div>
        </div>
        <div className=" mt-4">
          <div className="flex  gap-2">
            <div className=" w-1/2 flex items-start flex-col">
              <Button className="bg-[#AAFF00] items-start text-black text-[10px] hover:bg-[#AAFF00]/90 font-semibold p-1 rounded-sm h-6">
                Enquire Now
              </Button>
              <div className=" text-start text-[8px] mt-1">
                Get a free design consultation
              </div>
            </div>
            <div className=" w-1/2 flex items-start flex-col">
              <Button className="bg-[#AAFF00] items-start text-black text-[10px] hover:bg-[#AAFF00]/90 font-semibold p-1 rounded-sm h-6">
                View {data.packageType} Packages
              </Button>
              <div className=" text-start text-[8px] mt-1">
                View other package information
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
