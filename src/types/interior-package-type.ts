import { StaticImageData } from "next/image";

// Base types for common structures
type Dimensions = string;
type Price = string;

interface BaseRoom {
  wardrobe?: {
    type: string;
    dimensions: Dimensions;
    features: string;
  };
  bed?: {
    type: string;
    dimensions: Dimensions;
  };
  backrest?: {
    standard?: {
      type: string;
      dimensions: Dimensions;
    };
    options?: {
      halfBackrest?: {
        price: Price;
        dimensions: Dimensions;
      };
      fullBackrest?: {
        price: Price;
        dimensions: Dimensions;
      };
      half?: {
        price: Price;
        dimensions: Dimensions;
      };
      full?: {
        price: Price;
        dimensions: Dimensions;
      };
      note?: string;
    };
    type?: string;
    dimensions?: Dimensions;
    note?: string;
  };
  furniture?: {
    mattress?: string;
    sideTable?: string;
    dressingTable?: string;
    studyTable?: string;
    bookshelf?: string;
  };
  door?: {
    type: string;
    dimensions: Dimensions;
    handle: string;
  };
  headrest?: {
    type: string;
    dimensions: Dimensions;
    note: string;
  };
  mattress?: string;
}

export interface PackageDetailsType {
  packageType: string;
  entrance: {
    safetyDoor: string;
    shoeRack: string;
  };
  livingRoom: {
    display: {
      type: string;
      dimensions: Dimensions;
    };
    seating: {
      option1: {
        type: string;
        configuration: string;
      };
      option2: {
        type: string;
        range: string;
        note: string;
      };
    };
    furniture: {
      type: string;
      range?: string;
      note: string;
    };
  };
  diningArea: {
    option1: {
      table: string;
      seating: string;
    };
    option2: {
      seating: string;
      note: string;
    };
  };
  masterBedroom: BaseRoom;
  bedroom2?: BaseRoom;
  kidsBedroom?: BaseRoom;
  guestBedroom?: BaseRoom;
  modularKitchen: {
    cabinets: {
      bottom: {
        dimensions: Dimensions;
      };
      top: {
        dimensions: Dimensions;
      };
    };
    hettich: {
      type: string;
      warranty: string;
    };
    equipment: {
      hood: string;
      accessories: string;
      note?: string;
    };
  };
  notes: string[];
  actions: {
    enquiry:
      | string
      | {
          button?: string;
          description: string;
        };
    viewMore:
      | string
      | {
          button?: string;
          description: string;
        };
  };
}

export interface PackageType {
  image: StaticImageData;
  name: string;
  originalPrice: string;
  discountedPrice: string;
  description: string;
  packageDetails: PackageDetailsType;
}
