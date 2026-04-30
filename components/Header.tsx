import { MapPin, ShoppingCart } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-[#001C71] pt-6 pb-[28px] px-4 flex justify-between items-center text-white sticky top-0 z-50">
      <div className="flex flex-col">
        <div className="flex items-center gap-1 font-black text-[28px] tracking-tight">
          <span>Alta</span>
          <div className="bg-white text-[#001C71] p-[3px] rounded-md shadow-sm">
            <div className="w-3.5 h-3.5 relative">
              <div className="absolute top-1/2 left-0 right-0 h-[3.5px] -translate-y-1/2 bg-[#001C71] rounded-sm"></div>
              <div className="absolute left-1/2 top-0 bottom-0 w-[3.5px] -translate-x-1/2 bg-[#001C71] rounded-sm"></div>
            </div>
          </div>
          <span className="text-[#FF0000]">Farma</span>
        </div>
        <span className="text-[10px] text-gray-200 mt-1 font-medium tracking-wide">Saúde perto de você!</span>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1 text-[13px] font-bold">
            <MapPin size={16} className="text-[#FF0000] fill-[#FF0000]" />
            <span>Paudalho - PE</span>
          </div>
          <span className="text-[10px] text-gray-200 mt-0.5">Entrega rápida no bairro!</span>
        </div>

        <div className="relative mt-1">
          <ShoppingCart size={28} strokeWidth={1.5} />
          <span className="absolute -top-1.5 -right-2 bg-[#FF0000] text-white text-[10px] font-bold w-[18px] h-[18px] flex items-center justify-center rounded-full border-2 border-[#001C71]">
            3
          </span>
          {/* Small dots under the cart representing wheels */}
          <div className="absolute -bottom-1.5 right-[4px] flex gap-[6px]">
            <div className="w-[3px] h-[3px] rounded-full bg-white opacity-80"></div>
            <div className="w-[3px] h-[3px] rounded-full bg-white opacity-80"></div>
          </div>
        </div>
      </div>
    </header>
  );
}
