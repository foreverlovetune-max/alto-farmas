"use client";

import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();
  const router = useRouter();

  if (totalItems === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 mt-12 text-center h-full">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <ShoppingCartPlaceholder />
        </div>
        <h2 className="text-[20px] font-bold text-[#001C71] mb-2 tracking-tight">Carrinho vazio</h2>
        <p className="text-[14px] text-gray-500 mb-8">Adicione itens para continuar sua compra.</p>
        <button 
          onClick={() => router.push("/")}
          className="bg-[#001C71] text-white font-bold py-3 px-8 rounded-full shadow-md active:scale-95"
        >
          Voltar às compras
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white relative pb-28">
      <div className="flex items-center p-4 border-b border-gray-100">
        <button onClick={() => router.push("/")} className="p-2 -ml-2 text-[#001C71]">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-[18px] font-bold text-[#001C71] ml-2 tracking-tight">Meu Carrinho</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4">
        {items.map((item) => (
          <div key={item.product.id} className="flex gap-3 py-3 border-b border-gray-50">
            <div className={`w-[70px] h-[70px] rounded-xl flex items-center justify-center text-white text-[10px] shadow-sm font-bold p-1 text-center ${item.product.imageColor}`}>
              {item.product.imageText}
            </div>
            <div className="flex flex-col flex-1 justify-between py-0.5">
              <div className="flex justify-between items-start">
                <h3 className="text-[13px] font-bold text-gray-800 leading-[1.2] pr-2 break-words">
                  {item.product.name}
                </h3>
                <button 
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-red-400 p-1 -mt-1 -mr-1 hover:text-red-600 bg-red-50 rounded-full"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="flex justify-between items-end mt-2">
                <span className="font-black text-[#001C71] text-[15px]">
                  R${(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                </span>
                
                <div className="flex items-center bg-gray-100 rounded-full h-[32px] p-1 border border-gray-200">
                  <button 
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-full bg-white shadow-sm text-gray-700 font-bold active:scale-95"
                  >
                    <Minus size={14} strokeWidth={3} />
                  </button>
                  <span className="w-8 text-center text-[13px] font-bold text-gray-800">
                    {item.quantity}
                  </span>
                  <button 
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-full bg-white shadow-sm text-green-600 font-bold active:scale-95"
                  >
                    <Plus size={14} strokeWidth={3} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 w-full flex justify-center z-50">
        <div className="w-full max-w-[480px] bg-white border-t border-gray-100 p-4 pb-6 shadow-[0_-8px_20px_rgba(0,0,0,0.06)] rounded-t-[32px]">
          <div className="flex justify-between items-center mb-4 px-2">
            <span className="text-[14px] text-gray-500 font-medium">Total ({totalItems} itens)</span>
            <span className="text-[22px] font-black tracking-tight text-[#001C71]">
              R${totalPrice.toFixed(2).replace('.', ',')}
            </span>
          </div>
          
          <button 
            onClick={() => router.push("/checkout")}
            className="w-full bg-[#1EC249] text-white py-[14px] rounded-2xl font-bold tracking-tight text-[16px] shadow-lg shadow-green-500/20 active:scale-95 flex justify-center items-center gap-2"
          >
            Continuar para checkout
          </button>
        </div>
      </div>
    </div>
  );
}

function ShoppingCartPlaceholder() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
  );
}
