import { Heart, CheckSquare, Truck, HeartHandshake } from "lucide-react";

export default function Benefits() {
  return (
    <div className="px-6 py-6 pb-12 bg-[#F6F8FB]">
      <div className="grid grid-cols-4 gap-3">
        <div className="flex flex-col items-center justify-start bg-white px-1 py-4 pt-5 rounded-[20px] shadow-sm border border-gray-100">
          <Heart className="text-[#001C71] mb-3 stroke-[1.5]" size={26} />
          <span className="text-[#001C71] text-[9px] font-bold text-center leading-[1.2] px-1">Preços que cabem no bolso</span>
        </div>
        <div className="flex flex-col items-center justify-start bg-white px-1 py-4 pt-5 rounded-[20px] shadow-sm border border-gray-100">
          <CheckSquare className="text-[#001C71] mb-3 stroke-[1.5]" size={26} />
          <span className="text-[#001C71] text-[9px] font-bold text-center leading-[1.2] px-1">Produtos originais e de qualidade</span>
        </div>
        <div className="flex flex-col items-center justify-start bg-white px-1 py-4 pt-5 rounded-[20px] shadow-sm border border-gray-100">
          <Truck className="text-[#001C71] mb-3 stroke-[1.5]" size={26} />
          <span className="text-[#001C71] text-[9px] font-bold text-center leading-[1.2] px-1">Entrega rápida no seu bairro</span>
        </div>
        <div className="flex flex-col items-center justify-start bg-white px-1 py-4 pt-5 rounded-[20px] shadow-sm border border-gray-100">
          <HeartHandshake className="text-[#001C71] mb-3 stroke-[1.5]" size={26} />
          <span className="text-[#001C71] text-[9px] font-bold text-center leading-[1.2] px-1">Atendimento com carinho pra você!</span>
        </div>
      </div>
    </div>
  );
}
