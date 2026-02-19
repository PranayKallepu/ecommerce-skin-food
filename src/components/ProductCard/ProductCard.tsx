import React, { useState } from 'react';
import { FoodProduct } from '../../types';
import { ProductGallery } from '../ProductGallery/ProductGallery';
import { ProductInfo } from '../ProductInfo/ProductInfo';
import { ProductAttributes } from '../ProductAttributes/ProductAttributes';

export interface ProductCardProps {
    product: FoodProduct;
    onAddToCart?: (product: FoodProduct, quantity: number) => void;
    onBuyNow?: (product: FoodProduct, quantity: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onBuyNow }) => {
    const [quantity, setQuantity] = useState(1);
    const [isHovered, setIsHovered] = useState(false);

    const handleAddToCart = () => {
        if (onAddToCart) {
            onAddToCart(product, quantity);
        }
    };

    const handleBuyNow = () => {
        if (onBuyNow) {
            onBuyNow(product, quantity);
        }
    }

    const isOutOfStock = false;

    return (
        <div
            className="bg-white h-screen md:min-h-0 md:h-auto w-full max-w-md mx-auto relative md:rounded-[2rem] md:shadow-2xl overflow-y-auto overflow-x-hidden font-sans pb-32 md:pb-32"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-orange-50 to-transparent z-0 opacity-50" />

            <div className="relative z-10 px-5 pt-6 pb-2">
                {/* Gallery Section */}
                <ProductGallery images={product.images} productName={product.name} />
            </div>

            <div className="relative z-10 px-5 flex flex-col gap-2">
                {/* Info Section */}
                <ProductInfo product={product} />

                {/* Divider */}
                <div className="h-px bg-gray-100 w-full" />

                {/* Attributes Section */}
                <ProductAttributes
                    product={product}
                />
            </div>

            {/* Floating Action Bar / Bottom Sticky */}
            <div className="fixed md:absolute bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-20">
                <div className="flex items-center justify-between gap-4 max-w-md mx-auto">


                    {/* Action Buttons */}
                    <div className="flex flex-1 gap-2">
                        <button
                            onClick={handleAddToCart}
                            disabled={isOutOfStock}
                            className={`flex-1 h-12 px-2 rounded-2xl font-bold text-sm transition-all transform active:scale-95
                    ${isOutOfStock
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-orange-100 text-orange-600 hover:bg-orange-200'
                                }`}
                        >
                            Add
                        </button>
                        <button
                            onClick={handleBuyNow}
                            disabled={isOutOfStock}
                            className={`flex-[1.5] h-12 px-4 rounded-2xl font-bold text-white shadow-lg shadow-orange-500/20 text-sm transition-all transform active:scale-95
                    ${isOutOfStock
                                    ? 'bg-gray-300 cursor-not-allowed shadow-none'
                                    : 'bg-gradient-to-r from-orange-500 to-red-500 hover:to-orange-500'
                                }`}
                        >
                            {isOutOfStock ? 'Sold Out' : 'Buy Now'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
