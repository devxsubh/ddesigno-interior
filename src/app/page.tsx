import BusinessLanding from "@/components/landing/business-landing";
import FeatureTimeline from "@/components/landing/feature-timeline";
import Footer from "@/components/landing/footer";
import GreyModernFurniture from "@/components/landing/grey-modern-furniture";
import OurWork from "@/components/landing/our-work";
import Hero from "@/components/landing/hero";
import InteriorPackagesBhk from "@/components/landing/interior-package-bhk";
import InteriorPackages from "@/components/landing/interior-packages";
import MarqueeMobile from "@/components/landing/mobile/marquee-mobile";
import ModularKitchen from "@/components/landing/mobile/modular-kitchen";
import PaymentProcess from "@/components/landing/mobile/payment-process";
import OurService from "@/components/landing/our-service";
import Testimonials from "@/components/landing/testimonials";
import WhoWeAre from "@/components/landing/who-we-are";
import { packagesData } from "@/lib/constants";
import { packages1Bhk, packages2Bhk, packages3Bhk } from "@/lib/packages";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureTimeline />
      <InteriorPackages
        title="FURNITURE
PACKAGE OFFERS"
        packages={packagesData}
        viewMore={true}
      />
      <MarqueeMobile />
      <InteriorPackagesBhk showHeading={true} packages={packages1Bhk} />
      <MarqueeMobile />
      <InteriorPackagesBhk packages={packages2Bhk} />
      <MarqueeMobile />
      <InteriorPackagesBhk packages={packages3Bhk} />
      <MarqueeMobile />
      <ModularKitchen />
      <OurService />
      <PaymentProcess />
      <BusinessLanding />
      <OurWork />
      <WhoWeAre />
      <Testimonials />
      {/* <PaymentProcess /> */}
      <GreyModernFurniture />
      <Footer />
    </>
  );
}
