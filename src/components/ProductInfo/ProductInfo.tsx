import React from 'react';
import { FoodProduct } from '../../types';

interface ProductInfoProps {
    product: FoodProduct;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
    const currencySymbol = '₹';

    const VegBadge = ({ type }: { type: string }) => {
        const isVeg = type === 'Veg' || type === 'Vegan';
        return (
            <div className={`
        inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-bold
        ${isVeg ? 'border-green-500 text-green-700 bg-green-50' : 'border-red-500 text-red-700 bg-red-50'}
      `}>
                <div className={`w-2 h-2 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                {type}
            </div>
        );
    };

    return (
        <div className="flex flex-col gap-2">
            <div className="flex justify-between items-start">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <VegBadge type={product.vegType} />
                    </div>
                    <h1 className="text-2xl font-extrabold text-gray-900 mt-1 leading-tight">
                        {product.name}
                    </h1>
                </div>
            </div>

            <div className="flex items-end gap-2 mt-3">
                <span className="text-3xl font-black text-gray-900">
                    {currencySymbol}{product.price}
                </span>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mt-2 line-clamp-3">
                {product.description}
            </p>
        </div>
    );
};
