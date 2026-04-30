import { Flame } from "lucide-react";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "@/data/products";

export default function OffersSection() {
  const offerProducts = PRODUCTS.filter(p => p.isOffer);

  return (
    <div className="px-4 py-6 bg-[#FFF2F2] rounded-[32px] mt-4 mx-2 shadow-sm border border-[#FFE5E5]">
      <div className="flex justify-between items-center mb-5 px-1">
        <div className="flex items-center gap-2">
          <Flame className="text-[#FF0000] fill-[#FF0000]" size={22} />
          <h2 className="text-[#FF0000] font-bold text-[18px] tracking-tight">OFERTAS DO DIA</h2>
        </div>
        <button className="text-[#001C71] text-[12px] font-semibold hover:underline flex items-center gap-1">
          Ver todas <span className="text-[14px] leading-none mb-0.5">&rsaquo;</span>
        </button>
      </div>

      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 snap-x">
        {offerProducts.map((product, index) => (
          <div key={product.id} className={`snap-start ${index === offerProducts.length - 1 ? 'pr-4' : ''}`}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
