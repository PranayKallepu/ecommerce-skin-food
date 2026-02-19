// src/components/ProductCard/ProductCard.tsx
import { useState as useState2 } from "react";

// src/components/ProductGallery/ProductGallery.tsx
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var ProductGallery = ({ images, productName }) => {
  const [activeImage, setActiveImage] = useState(images[0]);
  if (!images || images.length === 0) {
    return /* @__PURE__ */ jsx("div", { className: "h-64 bg-gray-200 rounded-lg animate-pulse" });
  }
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsx("div", { className: "relative aspect-square w-full overflow-hidden rounded-2xl bg-gray-50 shadow-sm border border-gray-100", children: /* @__PURE__ */ jsx(
      "img",
      {
        src: activeImage,
        alt: productName,
        className: "h-full w-full object-cover transition-transform duration-300 hover:scale-105"
      }
    ) }),
    images.length > 1 && /* @__PURE__ */ jsx("div", { className: "flex gap-2 overflow-x-auto pb-2 scrollbar-hide", children: images.map((img, index) => /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => setActiveImage(img),
        className: `relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all ${activeImage === img ? "border-orange-500 shadow-md transform scale-95" : "border-transparent hover:border-gray-200 opacity-70 hover:opacity-100"}`,
        children: /* @__PURE__ */ jsx(
          "img",
          {
            src: img,
            alt: `${productName} view ${index + 1}`,
            className: "h-full w-full object-cover"
          }
        )
      },
      index
    )) })
  ] });
};

// src/components/ProductInfo/ProductInfo.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var ProductInfo = ({ product }) => {
  const currencySymbol = "\u20B9";
  const VegBadge = ({ type }) => {
    const isVeg = type === "Veg" || type === "Vegan";
    return /* @__PURE__ */ jsxs2("div", { className: `
        inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-bold
        ${isVeg ? "border-green-500 text-green-700 bg-green-50" : "border-red-500 text-red-700 bg-red-50"}
      `, children: [
      /* @__PURE__ */ jsx2("div", { className: `w-2 h-2 rounded-full ${isVeg ? "bg-green-600" : "bg-red-600"}` }),
      type
    ] });
  };
  return /* @__PURE__ */ jsxs2("div", { className: "flex flex-col gap-2", children: [
    /* @__PURE__ */ jsx2("div", { className: "flex justify-between items-start", children: /* @__PURE__ */ jsxs2("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ jsx2("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsx2(VegBadge, { type: product.vegType }) }),
      /* @__PURE__ */ jsx2("h1", { className: "text-2xl font-extrabold text-gray-900 mt-1 leading-tight", children: product.name })
    ] }) }),
    /* @__PURE__ */ jsx2("div", { className: "flex items-end gap-2 mt-3", children: /* @__PURE__ */ jsxs2("span", { className: "text-3xl font-black text-gray-900", children: [
      currencySymbol,
      product.price
    ] }) }),
    /* @__PURE__ */ jsx2("p", { className: "text-gray-600 text-sm leading-relaxed mt-2 line-clamp-3", children: product.description })
  ] });
};

// src/components/ProductAttributes/ProductAttributes.tsx
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var ProductAttributes = ({
  product,
  showIngredients = true
}) => {
  return /* @__PURE__ */ jsx3("div", { className: "flex flex-col gap-6 py-2", children: /* @__PURE__ */ jsxs3("div", { className: "bg-gray-50 rounded-xl p-4 border border-gray-100", children: [
    /* @__PURE__ */ jsx3("h3", { className: "text-sm font-bold text-gray-500 uppercase tracking-wider mb-3", children: "Nutrition Facts" }),
    /* @__PURE__ */ jsxs3("div", { className: "grid grid-cols-3 gap-2 text-center", children: [
      /* @__PURE__ */ jsx3(NutritionItem, { label: "Protein", value: product.nutritionalInfo.protein }),
      /* @__PURE__ */ jsx3(NutritionItem, { label: "Carbs", value: product.nutritionalInfo.carbs }),
      /* @__PURE__ */ jsx3(NutritionItem, { label: "Fat", value: product.nutritionalInfo.fat })
    ] })
  ] }) });
};
var NutritionItem = ({ label, value }) => /* @__PURE__ */ jsxs3("div", { className: "flex flex-col bg-white p-2 rounded-lg shadow-sm border border-gray-100", children: [
  /* @__PURE__ */ jsx3("span", { className: "text-md font-bold text-gray-800", children: value }),
  /* @__PURE__ */ jsx3("span", { className: "text-[10px] uppercase text-gray-400 font-medium", children: label })
] });

// src/components/ProductCard/ProductCard.tsx
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var ProductCard = ({ product, onAddToCart, onBuyNow }) => {
  const [quantity, setQuantity] = useState2(1);
  const [isHovered, setIsHovered] = useState2(false);
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product, quantity);
    }
  };
  const handleBuyNow = () => {
    if (onBuyNow) {
      onBuyNow(product, quantity);
    }
  };
  const isOutOfStock = false;
  return /* @__PURE__ */ jsxs4(
    "div",
    {
      className: "bg-white h-screen md:min-h-0 md:h-auto w-full max-w-md mx-auto relative md:rounded-[2rem] md:shadow-2xl overflow-y-auto overflow-x-hidden font-sans pb-32 md:pb-32",
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false),
      children: [
        /* @__PURE__ */ jsx4("div", { className: "absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-orange-50 to-transparent z-0 opacity-50" }),
        /* @__PURE__ */ jsx4("div", { className: "relative z-10 px-5 pt-6 pb-2", children: /* @__PURE__ */ jsx4(ProductGallery, { images: product.images, productName: product.name }) }),
        /* @__PURE__ */ jsxs4("div", { className: "relative z-10 px-5 flex flex-col gap-2", children: [
          /* @__PURE__ */ jsx4(ProductInfo, { product }),
          /* @__PURE__ */ jsx4("div", { className: "h-px bg-gray-100 w-full" }),
          /* @__PURE__ */ jsx4(
            ProductAttributes,
            {
              product
            }
          )
        ] }),
        /* @__PURE__ */ jsx4("div", { className: "fixed md:absolute bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-20", children: /* @__PURE__ */ jsx4("div", { className: "flex items-center justify-between gap-4 max-w-md mx-auto", children: /* @__PURE__ */ jsxs4("div", { className: "flex flex-1 gap-2", children: [
          /* @__PURE__ */ jsx4(
            "button",
            {
              onClick: handleAddToCart,
              disabled: isOutOfStock,
              className: `flex-1 h-12 px-2 rounded-2xl font-bold text-sm transition-all transform active:scale-95
                    ${isOutOfStock ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-orange-100 text-orange-600 hover:bg-orange-200"}`,
              children: "Add"
            }
          ),
          /* @__PURE__ */ jsx4(
            "button",
            {
              onClick: handleBuyNow,
              disabled: isOutOfStock,
              className: `flex-[1.5] h-12 px-4 rounded-2xl font-bold text-white shadow-lg shadow-orange-500/20 text-sm transition-all transform active:scale-95
                    ${isOutOfStock ? "bg-gray-300 cursor-not-allowed shadow-none" : "bg-gradient-to-r from-orange-500 to-red-500 hover:to-orange-500"}`,
              children: isOutOfStock ? "Sold Out" : "Buy Now"
            }
          )
        ] }) }) })
      ]
    }
  );
};
export {
  ProductAttributes,
  ProductCard,
  ProductGallery,
  ProductInfo
};
