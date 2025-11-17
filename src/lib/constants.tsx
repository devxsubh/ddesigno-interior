import { PackageType } from "@/types/interior-package-type";
import FT1 from "../../public/assets/FT1.png";
import FT2 from "../../public/assets/FT2.png";
import FT3 from "../../public/assets/FT3.png";
import { StaticImageData } from "next/image";

export const packagesData: PackageType[] = [
  {
    image: FT1 as StaticImageData,
    name: "1 BHK Package",
    originalPrice: "8 Lakh",
    discountedPrice: "₹5.99 Lakhs",
    description: "Essential woodwork for a 1 BHK",
    packageDetails: {
      packageType: "1 BHK",
      entrance: {
        safetyDoor: "1 No",
        shoeRack: "1 No",
      },
      livingRoom: {
        display: {
          type: "Premium LED display unit",
          dimensions: '60" x 60"',
        },
        seating: {
          option1: {
            type: "Sofa set |",
            configuration: "3+1+1 or 3+2",
          },
          option2: {
            type: "L shape sofa set",
            range: "till 75,000",
            note: "choose from design/co sofa ",
          },
        },
        furniture: {
          type: "Wooden center table",
          note: "choose from design/co sofa section",
        },
      },
      diningArea: {
        option1: {
          table: "6/4 Seater wooden dining table",
          seating: "6/4 Seater wooden dining chair",
        },
        option2: {
          seating: "3 Wooden chair and 3 seater dining bench",
          note: "Custom handle as per requirement",
        },
      },
      masterBedroom: {
        door: {
          type: "3/4 door hinged modern",
          dimensions: "6.0' x 6.6'",
          handle: "with handle",
        },
        bed: {
          type: "King size bed with storage",
          dimensions: '72"x 78"',
        },
        headrest: {
          type: "Stylish bed backrest",
          dimensions: '72" x 48"',
          note: "Pay extra for Full backrest starting from 29,999 | UP-3102",
        },
        mattress: "4 inch thick mattress",
        furniture: {
          sideTable: "Side table X1",
          dressingTable: "Dressing table with mirror X1",
          studyTable: "Custom made Study table",
          bookshelf: "Bookshelf with open storage",
        },
      },
      modularKitchen: {
        cabinets: {
          bottom: {
            dimensions: '96" x 33"',
          },
          top: {
            dimensions: '96" x 24"',
          },
        },
        hettich: {
          type: "German made",
          warranty: "10 years warranty",
        },
        equipment: {
          hood: "Hood and Fob",
          accessories:
            "cutlery tray, pan basket, plate rack, bottle pullout, waste management system, knife block etc. (as per requirement)",
        },
      },
      notes: [
        "This is an approximate estimate as per the selections made by you and is subject to change based on the measurements taken and design of additional scope of work",
        "All the furniture mentioned will be made as per site measurements",
        "All the required furniture dimensions are in standard size",
      ],
      actions: {
        enquiry: "Get a free design consultation",
        viewMore: "View other package information",
      },
    },
  },
  {
    image: FT2 as StaticImageData,
    name: "3 BHK Package",
    originalPrice: "15 Lakh",
    discountedPrice: "₹8.75 Lakhs",
    description: "Luxury interiors for a 2 BHK",
    packageDetails: {
      packageType: "3 BHK",
      entrance: {
        safetyDoor: "1 No",
        shoeRack: "1 No",
      },
      livingRoom: {
        display: {
          type: "Premium LED display unit",
          dimensions: '60" x 60"',
        },
        seating: {
          option1: {
            type: "Sofa set",
            configuration: "3+1+1 or 3+2",
          },
          option2: {
            type: "L shape sofa set",
            range: "₹75,000",
            note: "choose from ddesigno.co sofa section",
          },
        },
        furniture: {
          type: "Wooden center table",
          range: "till 15,000",
          note: "choose from ddesigno.co sofa section",
        },
      },
      diningArea: {
        option1: {
          table: "6/4 Seater wooden dining table",
          seating: "6/4 Seater wooden dining chair",
        },
        option2: {
          seating: "3 Wooden chair and 3 seater dining bench",
          note: "Changes will be done as per the client requirements",
        },
      },
      masterBedroom: {
        wardrobe: {
          type: "3/4 door hinged modern wardrobe",
          dimensions: "6'0\" x 6'6\"",
          features: "with handle",
        },
        bed: {
          type: "King size bed with storage",
          dimensions: '72" x 78"',
        },
        backrest: {
          standard: {
            type: "Stylish bed backrest",
            dimensions: '72" x 48"',
          },
          options: {
            halfBackrest: {
              price: "₹19,999",
              dimensions: '72" x 108"',
            },
            fullBackrest: {
              price: "₹29,999",
              dimensions: '108" x 108"',
            },
            note: "Based on client customization",
          },
        },
        furniture: {
          mattress: "4 inch thick mattress",
          sideTable: "Side table X1",
          dressingTable: "Dressing table with mirror X1",
          studyTable: "Custom made Study table",
          bookshelf: "Bookshelf with open storage",
        },
      },
      kidsBedroom: {
        wardrobe: {
          type: "3/4 door sliding modern wardrobe",
          dimensions: "6'0\" x 6'6\"",
          features: "with handle",
        },
        bed: {
          type: "Queen size bed with storage",
          dimensions: '60" x 72"',
        },
        backrest: {
          options: {
            half: {
              price: "₹9,999",
              dimensions: '72" x 108"',
            },
            full: {
              price: "₹19,999",
              dimensions: '108" x 108"',
            },
          },
        },
        furniture: {
          mattress: "4 inch thick mattress",
          sideTable: "Side table X1",
          dressingTable: "Dressing table with mirror X1",
          studyTable: "Custom made Study table",
          bookshelf: "Bookshelf with open storage",
        },
      },
      guestBedroom: {
        wardrobe: {
          type: "3/4 door sliding modern wardrobe",
          dimensions: "8'0\" x 6'0\"",
          features: "with handle",
        },
        bed: {
          type: "Queen size bed with storage",
          dimensions: '60" x 78"',
        },
        backrest: {
          type: "Stylish bed backrest",
        },
      },
      modularKitchen: {
        cabinets: {
          bottom: {
            dimensions: '96" x 33"',
          },
          top: {
            dimensions: '96" x 24"',
          },
        },
        hettich: {
          type: "German made",
          warranty: "10 years warranty",
        },
        equipment: {
          hood: "Hood and Fob",
          accessories:
            "cutlery trays, plain basket, plate rack, bottle pullout, waste management system, knife block, etc. | as per requirement",
        },
      },
      notes: [
        "This estimate is based on your selections and may vary depending on the dimensions of your space and design choices or additional scope of work",
        "All furniture materials will be made from Commercial ply",
        "All dimensions are based on standard size",
      ],
      actions: {
        enquiry: {
          button: "Enquire Now",
          description: "Get a free design consultation",
        },
        viewMore: {
          button: "View 3 BHK Package >",
          description: "View other package informations",
        },
      },
    },
  },
  {
    image: FT3 as StaticImageData,
    name: "2 BHK Package",
    originalPrice: "12 Lakh",
    discountedPrice: "₹7.85 Lakhs*",
    description: "Modern design for a 4 BHK",
    packageDetails: {
      packageType: "2 BHK",
      entrance: {
        safetyDoor: "1 No",
        shoeRack: "1 No",
      },
      livingRoom: {
        display: {
          type: "Premium LED display unit",
          dimensions: '60" x 60"',
        },
        seating: {
          option1: {
            type: "Sofa set",
            configuration: "3+1+1 or 3+2",
          },
          option2: {
            type: "L shape sofa set",
            range: "₹75,000",
            note: "choose from ddesigno.co sofa section",
          },
        },
        furniture: {
          type: "Wooden center table",
          range: "till 15,000",
          note: "choose from ddesigno.co sofa section",
        },
      },
      diningArea: {
        option1: {
          table: "6/4 Seater wooden dining table",
          seating: "6/4 Seater wooden dining chair",
        },
        option2: {
          seating: "3 Wooden chair and 3 seater dining bench",
          note: "Changes will be done as per the client requirements",
        },
      },
      masterBedroom: {
        wardrobe: {
          type: "3/4 door hinged modern wardrobe",
          dimensions: "6'0\" x 6'6\"",
          features: "with handle",
        },
        bed: {
          type: "King size bed with storage",
          dimensions: '72" x 78"',
        },
        backrest: {
          standard: {
            type: "Stylish bed backrest",
            dimensions: '72" x 48"',
          },
          options: {
            halfBackrest: {
              price: "₹19,999",
              dimensions: '72" x 108"',
            },
            fullBackrest: {
              price: "₹29,999",
              dimensions: '108" x 108"',
            },
            note: "Based on client customization",
          },
        },
        furniture: {
          mattress: "4 inch thick mattress",
          sideTable: "Side table X1",
          dressingTable: "Dressing table with mirror X1",
          studyTable: "Custom made Study table",
          bookshelf: "Bookshelf with open storage",
        },
      },
      bedroom2: {
        wardrobe: {
          type: "Soft close 3 or 4 door hinged wardrobe",
          dimensions: "6'0\" x 6'6\"",
          features: "with modern handle",
        },
        bed: {
          type: "Queen size bed with storage",
          dimensions: '60" x 72"',
        },
        backrest: {
          standard: {
            type: "Stylish bed backrest",
            dimensions: '60" x 48"',
          },
          options: {
            halfBackrest: {
              price: "₹19,999",
              dimensions: '72" x 108"',
            },
            fullBackrest: {
              price: "₹29,999",
              dimensions: '108" x 108"',
            },
            note: "Based on client customization",
          },
        },
        furniture: {
          mattress: "4 inch thick mattress",
        },
      },
      modularKitchen: {
        cabinets: {
          bottom: {
            dimensions: '96" x 33"',
          },
          top: {
            dimensions: '96" x 24"',
          },
        },
        hettich: {
          type: "German made",
          warranty: "10 years warranty",
        },
        equipment: {
          hood: "Hood and Fob",
          accessories:
            "cutlery trays, plain basket, plate rack, bottle pullout, waste management system, knife block, etc.",
          note: "as per requirement",
        },
      },
      notes: [
        "This estimate is based on your selections and may vary depending on the dimensions of your space and design choices or additional scope of work",
        "All furniture materials will be made from Commercial ply",
        "All dimensions are based on standard size",
      ],
      actions: {
        enquiry: {
          button: "Enquire Now",
          description: "Get a free design consultation",
        },
        viewMore: {
          button: "View 3 BHK Package >",
          description: "View other package informations",
        },
      },
    },
  },
];
