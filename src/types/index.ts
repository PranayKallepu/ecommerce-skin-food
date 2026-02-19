// export type FoodCategory =
//   | "Pizza"
//   | "Burger"
//   | "Beverage"
//   | "Dessert"
//   | "Salad"
//   | "Other";
export type VegType = "Veg" | "Non-Veg" | "Vegan";
// export type SpiceLevel = "Mild" | "Medium" | "Hot";
// export type Availability = "InStock" | "OutOfStock";

export interface NutritionalInfo {
  // calories: number;
  protein: string;
  carbs: string;
  fat: string;
}

export interface FoodProduct {
  id: string;
  name: string;
  // brand: string; // Brand or Restaurant name
  price: number;
  // discountPrice?: number;
  // currency: string;
  images: string[];
  // category: FoodCategory;
  vegType: VegType;
  // spiceLevel: SpiceLevel;
  // weight: string; // weight or portion size e.g., "500g", "1 Large"
  // ingredients: string[];
  nutritionalInfo: NutritionalInfo;
  // preparationTime: number; // in minutes
  // availability: Availability;
  // rating: number; // 0 to 5
  description: string;
}
