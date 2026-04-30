"use client";

import { ShoppingCart, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function CartBar() {
  const { totalItems, totalPrice } = useCart();
  const router = useRouter();

  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-[65px] left-0 w-full z-40 flex justify-center pointer-events-none">
      <div className="w-full max-w-[480px] bg-white rounded-t-[32px] shadow-[0_-8px_20px_rgba(0,0,0,0.06)] px-5 py-4 pointer-events-auto border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative ml-2">
            <ShoppingCart size={32} className="text-[#001C71]" strokeWidth={1.5} />
            <span className="absolute -top-1 -right-2 bg-[#FF0000] text-white text-[11px] font-bold w-[20px] h-[20px] flex items-center justify-center rounded-full border-2 border-white">
              {totalItems}
            </span>
            <div className="absolute -bottom-1.5 right-1/2 translate-x-1/2 flex gap-[5px]">
               <div className="w-[4px] h-[4px] rounded-full bg-[#001C71]"></div>
               <div className="w-[4px] h-[4px] rounded-full bg-[#001C71] opacity-50"></div>
            </div>
          </div>

          <div className="flex flex-col justify-center mt-1">
            <p className="text-[15px] font-bold text-gray-800 leading-tight">
              {totalItems} {totalItems === 1 ? 'item' : 'itens'} no carrinho
            </p>
            <p className="text-[14px] font-bold text-gray-800 leading-tight mt-0.5">Total: R${totalPrice.toFixed(2).replace('.', ',')}</p>
          </div>
        </div>

        <button 
          onClick={() => router.push('/cart')}
          className="bg-[#1EC249] hover:bg-[#1bb041] transition-colors py-[10px] pl-3 pr-4 rounded-[14px] flex items-center gap-2.5 shadow-md active:scale-95"
        >
          <div className="bg-white/20 p-1.5 rounded-full flex items-center justify-center border border-white/30">
            <ArrowRight size={18} className="text-white" strokeWidth={2} />
          </div>
          <div className="flex flex-col text-left text-white">
            <span className="text-[13px] font-bold leading-[1.1] tracking-tight">Ver Carrinho</span>
            <span className="text-[9px] font-medium leading-none mt-1 opacity-90 tracking-wide">Finalizar pedido</span>
          </div>
        </button>
      </div>
    </div>
  );
}
