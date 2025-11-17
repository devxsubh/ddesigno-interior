import { Button } from "@/components/ui/button";
import Image from "next/image";
import BusinessImg from "../../../public/assets/businesslanding.png";

export default function BusinessLanding() {
  return (
    <div className="relative bg-black min-h-[400px] w-full overflow-hidden  md:mb-14">
      <div className="container mx-auto px-4 py-10 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 ">
            <h2 className="text-white/90 text-xl text-center md:text-start  md:text-2xl font-medium">
              Enterprise | Hotels | Office
            </h2>
            <div className="space-y-4">
              <h1 className="text-[#BFFF00] text-xl text-center md:text-start  md:text-5xl font-bold tracking-tight">
                Ddesigno For Business
              </h1>
              <p className="text-white/80 text-lg md:text-2xl text-center md:text-start ">
                Special Pricing & Custom Solutions
              </p>
            </div>
            <div className=" flex items-center justify-center md:justify-start">
              <Button className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 font-semibold  text-lg h-auto">
                PLACE BULK ORDER
              </Button>
            </div>
          </div>
          <div className="relative h-[300px] md:h-[500px]">
            <Image
              src={BusinessImg}
              alt="Hero"
              className=" w-full bg-cover bg-center"
            />
          </div>
        </div>
        <div className="  md:hidden relative ">
          <div className=" text-[20px] text-center font-bold text-primary bg-black ">
            Crafting Spaces, Building Trust
          </div>
          <div className=" mt-6 p-4 bg-black">
            <div className=" text-xs font-bold text-primary">
              Experience, Expertise, Excellence
            </div>
            <div className=" text-xs text-justify ">
              With a legacy spanning over 10 years,{" "}
              <span className=" text-pretty ">D&apos;Designo </span>
              has become a trusted name in home interiors across India. Our
              extensive network of 15 cities, combined with a highly skilled
              professionals, allows us to deliver tailor-made design solutions
              that exceed expectations. From concept to completion, we ensure
              every project is handled with the highest standard of
              craftsmanship
            </div>
            <div className=" mt-10 flex items-center justify-start gap-2">
              <Button className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 font-semibold p-1 h-4  text-[10px] rounded-sm ">
                Connect with Us Today!
              </Button>
              <div className=" text-[10px] mt-2 flex items-center justify-center  ">
                Let’s Build Your{" "}
                <span className=" text-primary ml-1"> Dream Space</span>
              </div>
            </div>
          </div>
          <Image
            src="/assets/chare-skull.png"
            width={500}
            height={500}
            alt="Hero"
            className=" absolute top-48 -right-16 w-full bg-cover bg-center"
          />
        </div>
      </div>
    </div>
  );
}
