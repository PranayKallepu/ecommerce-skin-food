import React from 'react';

type VegType = "Veg" | "Non-Veg" | "Vegan";
interface NutritionalInfo {
    protein: string;
    carbs: string;
    fat: string;
}
interface FoodProduct {
    id: string;
    name: string;
    price: number;
    images: string[];
    vegType: VegType;
    nutritionalInfo: NutritionalInfo;
    description: string;
}

interface ProductCardProps {
    product: FoodProduct;
    onAddToCart?: (product: FoodProduct, quantity: number) => void;
    onBuyNow?: (product: FoodProduct, quantity: number) => void;
}
declare const ProductCard: React.FC<ProductCardProps>;

interface ProductGalleryProps {
    images: string[];
    productName: string;
}
declare const ProductGallery: React.FC<ProductGalleryProps>;

interface ProductInfoProps {
    product: FoodProduct;
}
declare const ProductInfo: React.FC<ProductInfoProps>;

interface ProductAttributesProps {
    product: FoodProduct;
    showIngredients?: boolean;
}
declare const ProductAttributes: React.FC<ProductAttributesProps>;

export { type FoodProduct, type NutritionalInfo, ProductAttributes, ProductCard, type ProductCardProps, ProductGallery, ProductInfo, type VegType };
