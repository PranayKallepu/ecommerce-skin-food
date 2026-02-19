import React from 'react';
import { FoodProduct, NutritionalInfo } from '../../types';

interface ProductAttributesProps {
    product: FoodProduct;
    showIngredients?: boolean;
}

export const ProductAttributes: React.FC<ProductAttributesProps> = ({
    product,
    showIngredients = true
}) => {

    return (
        <div className="flex flex-col gap-6 py-2">

            {/* Nutritional Info */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Nutrition Facts</h3>
                <div className="grid grid-cols-3 gap-2 text-center">
                    <NutritionItem label="Protein" value={product.nutritionalInfo.protein} />
                    <NutritionItem label="Carbs" value={product.nutritionalInfo.carbs} />
                    <NutritionItem label="Fat" value={product.nutritionalInfo.fat} />
                </div>
            </div>
        </div>
    );
};

const NutritionItem = ({ label, value }: { label: string, value: string }) => (
    <div className="flex flex-col bg-white p-2 rounded-lg shadow-sm border border-gray-100">
        <span className="text-md font-bold text-gray-800">{value}</span>
        <span className="text-[10px] uppercase text-gray-400 font-medium">{label}</span>
    </div>
);
