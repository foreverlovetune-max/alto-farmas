import { Bike, MessageCircle, ShieldCheck } from "lucide-react";

export default function Banner() {
  return (
    <div className="px-4 pb-4">
      <div className="bg-gradient-to-r from-[#001254] to-[#002fbc] rounded-2xl p-5 relative overflow-hidden text-white shadow-lg h-[180px]">
        {/* Curved shape on right */}
        <div className="absolute right-0 top-0 bottom-0 w-[45%] bg-gradient-to-l from-white/20 to-transparent rounded-l-[40px] opacity-30 pointer-events-none"></div>

        <div className="relative z-10 w-[55%] h-full flex flex-col justify-between">
          <h2 className="text-[22px] font-bold leading-[1.1] tracking-tight">
            Tudo que você <br />
            precisa com <br />
            <span className="text-[#FF0000] bg-white/90 px-1 py-0.5 rounded-md inline-block mt-1">preço baixo!</span>
          </h2>

          <div className="flex gap-4 mt-auto">
            <div className="flex flex-col items-center gap-1">
              <Bike size={22} className="opacity-90" strokeWidth={1.5} />
              <span className="text-[8px] text-center leading-tight font-medium">Entrega<br/>rápida</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <MessageCircle size={22} className="opacity-90" strokeWidth={1.5} />
              <span className="text-[8px] text-center leading-tight font-medium">Peça pelo<br/>WhatsApp</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck size={22} className="opacity-90" strokeWidth={1.5} />
              <span className="text-[8px] text-center leading-tight font-medium">Compra<br/>segura</span>
            </div>
          </div>
        </div>

        {/* Product mockups on the right */}
        <div className="absolute -right-2 top-0 bottom-0 w-[50%] flex items-center justify-start pointer-events-none">
            <div className="relative w-full h-full flex items-center">
              {/* Product 1: Pampers */}
              <div className="absolute left-0 z-30 w-24 h-28 bg-[#18C3B1] rounded-lg shadow-xl border-2 border-white flex flex-col items-center justify-center p-2 rotate-[-4deg]">
                <span className="text-white font-bold text-xs">Pampers</span>
                <span className="text-white text-[8px]">confort sec</span>
                <div className="bg-[#FF0000] text-white text-[8px] font-bold px-1 mt-auto rounded-sm">M 34</div>
              </div>
              {/* Product 2: Huggies */}
              <div className="absolute left-16 z-20 top-4 w-20 h-24 bg-[#FF0000] rounded-lg shadow-lg border-2 border-white flex flex-col items-center p-2 rotate-[4deg]">
                 <span className="text-white font-black text-[10px]">HUGGIES</span>
                 <span className="text-white text-[7px] mb-auto">Supreme Care</span>
                 <div className="bg-[#FF9900] text-white text-[8px] font-bold px-1 rounded-sm w-full text-center">XG 36</div>
              </div>
              {/* Product 3: Johnson's or Ninho (Mocked) */}
              <div className="absolute left-28 z-10 bottom-6 w-16 h-20 bg-[#9B51E0] rounded-full shadow-lg border-2 border-white flex flex-col items-center justify-center p-2">
                 <span className="text-white font-bold text-[8px] italic mt-4">Johnson&apos;s</span>
              </div>
            </div>
        </div>
      </div>

      <div className="flex justify-center gap-1.5 mt-4">
        <div className="w-6 h-1.5 bg-[#001C71] rounded-full"></div>
        <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
        <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
        <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  );
}
