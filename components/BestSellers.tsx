import ProductCard from "./ProductCard";
import { PRODUCTS } from "@/data/products";

interface BestSellersProps {
  title?: string;
  categoryFilter?: string;
}

export default function BestSellers({ title = "Mais vendidos", categoryFilter }: BestSellersProps) {
  let products = categoryFilter && categoryFilter !== "Promoções"
    ? PRODUCTS.filter(p => p.category === categoryFilter)
    : PRODUCTS.filter(p => !p.isOffer);

  // If no products found for category, show all non-offers as fallback
  if (products.length === 0) {
    products = PRODUCTS.filter(p => !p.isOffer);
  }

  return (
    <div className="px-6 py-8 bg-white">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-[#001C71] font-bold text-[18px] tracking-tight">{title}</h2>
        <button className="text-[#001C71] text-[12px] font-semibold hover:underline flex items-center gap-1">
          Ver todos <span className="text-[14px] leading-none mb-0.5">&rsaquo;</span>
        </button>
      </div>

      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-6 px-6 snap-x">
        {products.map((product, index) => (
          <div key={product.id} className={`snap-start ${index === products.length - 1 ? 'pr-6' : ''}`}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
