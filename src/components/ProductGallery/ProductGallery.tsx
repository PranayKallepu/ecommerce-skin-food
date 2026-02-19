import React, { useState } from 'react';

interface ProductGalleryProps {
    images: string[];
    productName: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ images, productName }) => {
    const [activeImage, setActiveImage] = useState(images[0]);

    if (!images || images.length === 0) {
        return <div className="h-64 bg-gray-200 rounded-lg animate-pulse" />;
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gray-50 shadow-sm border border-gray-100">
                <img
                    src={activeImage}
                    alt={productName}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
            </div>

            {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {images.map((img, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveImage(img)}
                            className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all ${activeImage === img
                                    ? 'border-orange-500 shadow-md transform scale-95'
                                    : 'border-transparent hover:border-gray-200 opacity-70 hover:opacity-100'
                                }`}
                        >
                            <img
                                src={img}
                                alt={`${productName} view ${index + 1}`}
                                className="h-full w-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
