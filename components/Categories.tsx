import { Flame, Shirt, Pill, Droplet, Sparkles, HeartPulse } from "lucide-react";

interface CategoriesProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function Categories({ activeCategory, onCategoryChange }: CategoriesProps) {
  const categories = [
    { name: "Promoções", icon: Flame },
    { name: "Fraldas", icon: Shirt },
    { name: "Medicamentos", icon: Pill },
    { name: "Higiene", icon: Droplet },
    { name: "Cuidados Pessoais", icon: Sparkles },
    { name: "Saúde", icon: HeartPulse },
  ];

  return (
    <div className="px-4 py-2 overflow-x-auto no-scrollbar">
      <div className="flex gap-[10px] w-max">
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          const isActive = cat.name === activeCategory;
          return (
            <button
              key={i}
              onClick={() => onCategoryChange(cat.name)}
              className={`flex flex-col items-center justify-center w-[85px] h-[85px] rounded-2xl border transition-all ${
                isActive
                  ? "bg-[#FF0000] text-white border-[#FF0000] shadow-[0_4px_10px_rgba(255,0,0,0.3)]"
                  : "bg-white text-gray-500 border-gray-200 shadow-sm hover:border-[#001C71]/30"
              }`}
            >
              <Icon size={28} strokeWidth={1.5} className={isActive ? "text-white mb-2" : "text-[#001C71] mb-2"} />
              <span className={`text-[10px] font-semibold text-center leading-tight px-1 ${isActive ? 'text-white' : 'text-gray-700'}`}>
                {cat.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
