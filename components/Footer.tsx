export default function Footer() {
  return (
    <footer className="bg-[#001C71] text-white pt-10 pb-[140px] px-8 flex flex-col gap-8 relative overflow-hidden">
      
      {/* Footer Content Flex Row Wrapper */}
      <div className="flex justify-between items-start z-10 w-full">
        
        {/* Brand Left */}
        <div className="flex flex-col items-start pt-1">
          <div className="flex items-center gap-0.5 font-bold text-[22px] tracking-tight leading-none mb-1">
            <span>Alta</span>
            <div className="bg-white text-[#001C71] p-[2px] rounded border border-transparent shadow-sm mx-0.5">
              <div className="w-[10px] h-[10px] relative">
                <div className="absolute top-1/2 left-0 right-0 h-[2.5px] -translate-y-1/2 bg-[#001C71] rounded-sm"></div>
                <div className="absolute left-1/2 top-0 bottom-0 w-[2.5px] -translate-x-1/2 bg-[#001C71] rounded-sm"></div>
              </div>
            </div>
            <span className="text-[#FF0000]">Farma</span>
          </div>
          <span className="text-[10px] text-gray-300 font-medium tracking-wide leading-none">Saúde perto de você!</span>
        </div>

        {/* Schedule Middle */}
        <div className="flex flex-col text-[11px] text-center border-x border-[#ffffff30] px-5 pb-2">
          <span className="font-bold mb-1 tracking-wide text-[12px]">Horário de funcionamento</span>
          <span className="text-gray-300 leading-[1.6]">Segunda a Sábado: 7h às 21h</span>
          <span className="text-gray-300 leading-[1.6]">Domingo: 7h às 13h</span>
        </div>

        {/* Contacts Right */}
        <div className="flex flex-col gap-2 text-[11px] pt-1 pl-1">
          <div className="flex items-center gap-[6px]">
            <span className="w-4 h-4 rounded-full border border-white flex items-center justify-center text-[10px] font-bold">?</span>
            <span className="text-gray-200">Fale conosco</span>
          </div>
          
          <div className="flex items-center gap-[6px] text-[#25D366] font-bold mt-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.031 0C5.383 0 0 5.373 0 12c0 2.115.548 4.143 1.583 5.952L0 24l6.195-1.62c1.761.97 3.754 1.483 5.836 1.483 6.647 0 12.03-5.373 12.03-12S18.678 0 12.031 0z"/>
            </svg>
            <span className="tracking-wide">(81) 99999-9999</span>
          </div>
          
          <div className="flex items-center gap-[6px] font-bold mt-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            <span className="tracking-wide text-white">@altofarma</span>
          </div>
        </div>
        
      </div>

      <div className="text-center text-[10px] text-[#ffffff80] pt-6 border-t border-[#ffffff20] z-10 w-full mt-2 font-medium tracking-wide">
        © 2024 Alto Farma. Todos os direitos reservados.
      </div>
    </footer>
  );
}
