"use client";

import { useState } from "react";
import Banner from "@/components/Banner";
import Categories from "@/components/Categories";
import OffersSection from "@/components/OffersSection";
import BestSellers from "@/components/BestSellers";
import Benefits from "@/components/Benefits";
import CartBar from "@/components/CartBar";

export default function Page() {
  const [activeCategory, setActiveCategory] = useState("Promoções");

  return (
    <>
      <Banner />
      <Categories activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      
      {activeCategory === "Promoções" ? (
        <>
          <OffersSection />
          <BestSellers />
        </>
      ) : (
        <div className="px-4 py-6">
          <BestSellers title={`Produtos em ${activeCategory}`} categoryFilter={activeCategory} />
        </div>
      )}
      
      <Benefits />
      <CartBar />
    </>
  );
}
