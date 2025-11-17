"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { PackageDetailsType } from "@/types/interior-package-type";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronRight, Home, Sofa, Utensils, Bed } from "lucide-react";
import { motion } from "framer-motion";

export default function PackageDetailsDialog({
  packageDetails,
}: {
  packageDetails: PackageDetailsType;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <motion.div whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.98 }}>
          <Button
            variant="outline"
            className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold relative overflow-hidden group"
          >
            <motion.span
              className="absolute inset-0 bg-white/20"
              initial={{ x: "-100%", opacity: 0, scale: 0 }}
              whileHover={{
                x: "100%",
                opacity: 0.4,
                scale: 2,

                transition: { duration: 0.6, ease: "easeInOut" },
              }}
            />
            <motion.div
              initial={{ y: 0 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              View Details
            </motion.div>
          </Button>
        </motion.div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px] max-h-[100vh] bg-dark border-none ">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {packageDetails.packageType} Package
          </DialogTitle>
          <DialogDescription>
            Comprehensive details of your selected interior package
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-[60vh] pr-4 ">
          <div className="space-y-6">
            <Section icon={<Home className="w-5 h-5" />} title="Entrance">
              <p>Safety Door: {packageDetails.entrance.safetyDoor}</p>
              <p>Shoe Rack: {packageDetails.entrance.shoeRack}</p>
            </Section>
            <Section icon={<Sofa className="w-5 h-5" />} title="Living Room">
              <SubSection title="Display">
                <p>Type: {packageDetails.livingRoom.display.type}</p>
                <p>
                  Dimensions: {packageDetails.livingRoom.display.dimensions}
                </p>
              </SubSection>
              <SubSection title="Seating">
                <p>
                  Option 1: {packageDetails.livingRoom.seating.option1.type} (
                  {packageDetails.livingRoom.seating.option1.configuration})
                </p>
                <p>
                  Option 2: {packageDetails.livingRoom.seating.option2.type}{" "}
                  (Range: {packageDetails.livingRoom.seating.option2.range})
                </p>
                <p className="text-sm text-muted-foreground">
                  {packageDetails.livingRoom.seating.option2.note}
                </p>
              </SubSection>
              <SubSection title="Furniture">
                <p>
                  {packageDetails.livingRoom.furniture.type} (Range:{" "}
                  {packageDetails.livingRoom.furniture.range})
                </p>
                <p className="text-sm text-muted-foreground">
                  {packageDetails.livingRoom.furniture.note}
                </p>
              </SubSection>
            </Section>
            <Section
              icon={<Utensils className="w-5 h-5" />}
              title="Dining Area"
            >
              <div></div>
            </Section>
            <Section icon={<Bed className="w-5 h-5" />} title="Master Bedroom">
              <div></div>
            </Section>
            {/* Add similar sections for Kids Bedroom, Guest Bedroom, and Modular Kitchen */}
          </div>
        </ScrollArea>
        <Separator className="my-4" />
        <div>
          <h3 className="text-lg font-semibold mb-2">Notes:</h3>
          <ul className="list-disc pl-5 space-y-1">
            {packageDetails.notes.map((note, index) => (
              <li key={index} className="text-sm text-muted-foreground">
                {note}
              </li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center space-x-2">
        {icon}
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <div className="pl-7">{children}</div>
    </div>
  );
}

function SubSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-2 space-y-1">
      <h4 className="font-medium flex items-center">
        <ChevronRight className="w-4 h-4 mr-1" />
        {title}
      </h4>
      <div className="ml-5">{children}</div>
    </div>
  );
}
