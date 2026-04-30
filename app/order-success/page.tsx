"use client";

import { CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function OrderSuccessPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center h-full bg-white px-6 pt-20 pb-32">
      <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6">
        <CheckCircle2 size={48} className="text-[#1EC249]" strokeWidth={2.5} />
      </div>
      
      <h1 className="text-[24px] font-black text-[#001C71] mb-3 tracking-tight text-center">
        Pedido enviado<br/>com sucesso!
      </h1>
      
      <p className="text-[14px] text-gray-500 text-center mb-10 leading-relaxed px-4">
        Agradecemos a preferência.<br/>Caso o WhatsApp não tenha aberto automaticamente, você pode nos contatar no número (81) 99999-9999.
      </p>

      <button 
        onClick={() => router.push("/")}
        className="w-full bg-[#001C71] text-white py-[14px] rounded-2xl font-bold tracking-tight text-[16px] shadow-lg shadow-blue-900/20 active:scale-95 transition-transform"
      >
        Voltar para o Início
      </button>
    </div>
  );
}
