"use client";

import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart, totalItems } = useCart();
  const router = useRouter();

  const [formData, setFormData] = useState({
    nome: "",
    whatsapp: "",
    endereco: "",
    numero: "",
    bairro: "",
    complemento: "",
    pagamento: "Pix",
    troco: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (totalItems === 0) {
      router.push("/");
    }
  }, [totalItems, router]);

  if (totalItems === 0) {
    return null;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.nome || !formData.whatsapp || !formData.endereco || !formData.numero || !formData.bairro) {
      setError("Preencha todos os campos obrigatórios.");
      return;
    }

    setLoading(true);

    try {
      // Create order entry if Supabase is actually configured
      if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
        const { data: order, error: orderError } = await supabase.from('orders').insert({
          customer_name: formData.nome,
          customer_phone: formData.whatsapp,
          address: `${formData.endereco}, ${formData.numero} - ${formData.bairro} ${formData.complemento ? ' (' + formData.complemento + ')' : ''}`,
          payment_method: formData.pagamento,
          total: totalPrice
        }).select().single();

        if (orderError) throw orderError;
        if (order) {
          const orderItems = items.map(item => ({
            order_id: order.id,
            product_id: item.product.id,
            quantity: item.quantity,
            price: item.product.price
          }));

          const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
          if (itemsError) throw itemsError;
        }
      }

      // Generate WhatsApp Link
      const productListText = items.map(
        i => `- ${i.product.name} (x${i.quantity}) - R$ ${(i.product.price * i.quantity).toFixed(2).replace('.', ',')}`
      ).join('\n');

      let text = `Olá, gostaria de fazer um pedido:\n\n`;
      text += `📦 *Dados do cliente*\n`;
      text += `Nome: ${formData.nome}\n`;
      text += `Telefone: ${formData.whatsapp}\n\n`;
      text += `📍 *Endereço*\n`;
      text += `${formData.endereco}, Nº ${formData.numero}\n`;
      text += `Bairro: ${formData.bairro}\n`;
      if (formData.complemento) text += `Complemento: ${formData.complemento}\n`;
      text += `\n🛒 *Pedido*\n${productListText}\n\n`;
      text += `💰 *Total: R$ ${totalPrice.toFixed(2).replace('.', ',')}*\n\n`;
      text += `💳 *Pagamento:* ${formData.pagamento}`;
      if (formData.pagamento === "Dinheiro" && formData.troco) {
        text += ` (Troco para R$ ${formData.troco})`;
      }

      const encodedText = encodeURIComponent(text);
      const whatsappPhone = "5581999999999";
      
      // Redirect to success before opening whatsapp (so when they return they see success)
      clearCart();
      router.push("/order-success");
      
      setTimeout(() => {
        window.open(`https://wa.me/${whatsappPhone}?text=${encodedText}`, "_blank");
      }, 500);

    } catch (err: any) {
      console.error(err);
      setError("Erro ao salvar o pedido. Redirecionando para o WhatsApp.");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative pb-28">
      <div className="flex items-center p-4 border-b border-gray-100">
        <button onClick={() => router.back()} className="p-2 -ml-2 text-[#001C71]">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-[18px] font-bold text-[#001C71] ml-2 tracking-tight">Checkout</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        <div>
          <h2 className="text-[#001C71] font-bold mb-3">Dados Pessoais</h2>
          <div className="space-y-3">
            <input 
              name="nome" value={formData.nome} onChange={handleInputChange} 
              placeholder="Nome completo *" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-[#001C71]" 
            />
            <input 
              name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} 
              placeholder="WhatsApp *" type="tel" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-[#001C71]" 
            />
          </div>
        </div>

        <div>
          <h2 className="text-[#001C71] font-bold mb-3">Endereço de Entrega</h2>
          <div className="space-y-3">
            <input 
              name="endereco" value={formData.endereco} onChange={handleInputChange} 
              placeholder="Rua/Avenida *" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-[#001C71]" 
            />
            <div className="flex gap-3">
              <input 
                name="numero" value={formData.numero} onChange={handleInputChange} 
                placeholder="Número *" className="w-1/3 border border-gray-200 rounded-xl p-3 text-sm focus:outline-[#001C71]" 
              />
              <input 
                name="bairro" value={formData.bairro} onChange={handleInputChange} 
                placeholder="Bairro *" className="w-2/3 border border-gray-200 rounded-xl p-3 text-sm focus:outline-[#001C71]" 
              />
            </div>
            <input 
              name="complemento" value={formData.complemento} onChange={handleInputChange} 
              placeholder="Complemento (opcional)" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-[#001C71]" 
            />
          </div>
        </div>

        <div>
          <h2 className="text-[#001C71] font-bold mb-3">Forma de Pagamento</h2>
          <div className="space-y-3">
            <select 
              name="pagamento" value={formData.pagamento} onChange={handleInputChange}
              className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-[#001C71] bg-white"
            >
              <option value="Pix">Pix</option>
              <option value="Cartão na entrega">Cartão na entrega</option>
              <option value="Dinheiro">Dinheiro</option>
            </select>

            {formData.pagamento === "Dinheiro" && (
              <input 
                name="troco" value={formData.troco} onChange={handleInputChange} 
                placeholder="Troco para quanto? (Ex: 50)" type="number" 
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-[#001C71]" 
              />
            )}
          </div>
        </div>
      </form>

      <div className="fixed bottom-0 left-0 w-full flex justify-center z-50">
        <div className="w-full max-w-[480px] bg-white border-t border-gray-100 p-4 pb-6 shadow-[0_-8px_20px_rgba(0,0,0,0.06)] rounded-t-[32px]">
          <div className="flex justify-between items-center mb-4 px-2">
            <span className="text-[14px] text-gray-500 font-medium">Total a pagar</span>
            <span className="text-[22px] font-black tracking-tight text-[#001C71]">
              R${totalPrice.toFixed(2).replace('.', ',')}
            </span>
          </div>
          
          <button 
            onClick={handleSubmit} disabled={loading}
            className="w-full bg-[#1EC249] disabled:bg-gray-400 text-white py-[14px] rounded-2xl font-bold tracking-tight text-[16px] shadow-lg shadow-green-500/20 active:scale-95 flex justify-center items-center gap-2 transition-transform"
          >
            {loading ? "Processando..." : "Finalizar Pedido"}
          </button>
        </div>
      </div>
    </div>
  );
}
