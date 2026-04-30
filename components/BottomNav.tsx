import { Home, LayoutGrid, Search, FileText, User } from "lucide-react";

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 w-full z-50 flex justify-center pointer-events-none">
      <div className="w-full max-w-[480px] bg-[#F8F9FB] border-t border-gray-200 flex justify-between px-6 pt-3 pb-4 pointer-events-auto">
        <button className="flex flex-col items-center gap-[6px] text-[#001C71] w-14">
          <Home size={24} className="fill-[#001C71]" />
          <span className="text-[10px] font-bold tracking-wide">Início</span>
        </button>
        <button className="flex flex-col items-center gap-[6px] text-[#9CA3AF] hover:text-[#001C71] transition-colors w-14">
          <LayoutGrid size={24} strokeWidth={2} />
          <span className="text-[10px] font-semibold tracking-wide">Categorias</span>
        </button>
        <button className="flex flex-col items-center gap-[6px] text-[#9CA3AF] hover:text-[#001C71] transition-colors w-14">
          <Search size={24} strokeWidth={2} />
          <span className="text-[10px] font-semibold tracking-wide">Buscar</span>
        </button>
        <button className="flex flex-col items-center gap-[6px] text-[#9CA3AF] hover:text-[#001C71] transition-colors w-14">
          <FileText size={24} strokeWidth={2} />
          <span className="text-[10px] font-semibold tracking-wide">Pedidos</span>
        </button>
        <button className="flex flex-col items-center gap-[6px] text-[#9CA3AF] hover:text-[#001C71] transition-colors w-14">
          <User size={24} strokeWidth={2} />
          <span className="text-[10px] font-semibold tracking-wide">Conta</span>
        </button>
      </div>
    </div>
  );
}
