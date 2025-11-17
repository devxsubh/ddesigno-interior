import Image from "next/image";
import img from "../../../../public/assets/kb.png";
import { Button } from "@/components/ui/button";

export default function ModularKitchen() {
  return (
    <div className=" md:hidden">
      <div className=" bg-black text-white p-4 md:p-8 ">
        <div className=" mx-auto">
          <div className="space-y-4 text-center mb-8">
            <h1 className="text-2xl  font-bold tracking-tight">
              <span className="text-[#ADFF2F]">MODULER KITCHEN</span>
            </h1>
            <h2 className="text-2xl md:text-4xl font-semibold">
              Package Offers
            </h2>
          </div>
          <div className=" flex w-[]">
            <Image
              src={img}
              alt="Hero"
              className="object-cover w-[40%] rounded-s-lg h-full transition-transform duration-300 group-hover:scale-105"
            />
            {/* <div className=" "></div> */}
            <div className="text-[10px] flex flex-col  items-end justify-center w-full">
              <div className=" self-end">
                <div className="text-end ">
                  Your{" "}
                  <span className="text-[#ADFF2F] font-bold  whitespace-nowrap">
                    DREAM MODULAR KITCHEN
                  </span>
                </div>
                <div className="text-end">
                  Starting at{" "}
                  <span className="text-[#ADFF2F] font-bold text-[12px]">
                    Just 1,79,000
                  </span>
                </div>
                <div className="leading-relaxed text-[7px] items-end text-end">
                  Upgrade your home with a{" "}
                  <span className="text-[#CCFF00]">
                    stylish, functional, and durable modular kitchen
                  </span>{" "}
                  designed to suit your lifestyle and budget.
                </div>
              </div>
              <Button className=" text-[9px] mt-4 rounded-sm py-0 h-4 font-bold p-1">
                Get a Free Design Consultation Today!
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
