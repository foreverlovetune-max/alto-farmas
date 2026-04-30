"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  
  const {
    discount,
    imageColor,
    imageText,
    name: title,
    oldPrice,
    price: newPrice,
    isOffer
  } = product;

  return (
    <div className={`flex-shrink-0 w-[150px] rounded-[20px] bg-white border p-3 flex flex-col relative shadow-sm ${
      isOffer ? 'border-[#FFD5D5]' : 'border-gray-100'
    }`}>
      {/* Discount Badge */}
      {discount && (
        <div className="absolute top-0 left-0 bg-[#FF0000] text-white text-[10px] font-bold px-2 py-1 rounded-br-lg rounded-tl-[20px] z-10 tracking-wide">
          {discount}
        </div>
      )}

      {/* Image Placeholder */}
      <div className="h-[110px] mt-2 mb-3 flex items-center justify-center rounded-xl p-2 relative overflow-hidden">
        <div className={`w-full h-full rounded-lg flex items-center justify-center text-xs font-bold text-white shadow-inner ${imageColor}`}>
          <span className="opacity-90">{imageText}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-end">
        <h3 className="text-[12px] font-semibold text-gray-800 leading-[1.3] mb-3 line-clamp-3 h-[46px]">
          {title}
        </h3>

        <div className="flex items-end justify-between mt-auto">
          <div className="flex flex-col">
            {oldPrice && (
              <span className="text-[10px] text-gray-400 line-through font-medium leading-none mb-1">
                R${oldPrice.toFixed(2).replace('.', ',')}
              </span>
            )}
            <span className={`font-black tracking-tight ${isOffer ? 'text-[#FF0000] text-[16px]' : 'text-[#001C71] text-[16px]'}`}>
              R${newPrice.toFixed(2).replace('.', ',')}
            </span>
          </div>

          <button 
            onClick={() => addToCart(product)}
            className={`w-[26px] h-[26px] z-20 relative rounded-full flex items-center justify-center text-white shadow-md ${
            isOffer ? 'bg-[#FF0000]' : 'bg-[#001C71]'
          } active:scale-95 transition-transform`}>
            <span className="text-xl leading-none font-medium mb-[2px] ml-[1px]">+</span>
          </button>
        </div>
      </div>
    </div>
  );
}
