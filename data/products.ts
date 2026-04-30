export interface Product {
  id: string;
  category: string;
  name: string;
  imageColor: string;
  imageText: string;
  oldPrice?: number;
  price: number;
  isOffer: boolean;
  discount?: string;
}

export const CATEGORIES = [
  "Promoções",
  "Fraldas",
  "Medicamentos",
  "Higiene",
  "Cuidados Pessoais",
  "Saúde",
];

export const PRODUCTS: Product[] = [
  // Fraldas
  {
    id: "p1",
    category: "Fraldas",
    name: "Fralda Pampers Confort Sec M 84un",
    imageColor: "bg-[#18C3B1]",
    imageText: "Pampers",
    oldPrice: 129.90,
    price: 99.90,
    isOffer: true,
    discount: "-23%"
  },
  {
    id: "p2",
    category: "Fraldas",
    name: "Fralda Huggies Supreme Care XG 36un",
    imageColor: "bg-[#FF0000]",
    imageText: "Huggies",
    oldPrice: 74.90,
    price: 61.90,
    isOffer: true,
    discount: "-18%"
  },
  
  // Higiene
  {
    id: "p3",
    category: "Higiene",
    name: "Sabonete Johnson's Hora do Sono 200ml",
    imageColor: "bg-[#9B51E0]",
    imageText: "Johnson's",
    oldPrice: 16.90,
    price: 14.29,
    isOffer: true,
    discount: "-15%"
  },
  
  // Saúde / Medicamentos
  {
    id: "p4",
    category: "Medicamentos",
    name: "Dorflex 36 comprimidos",
    imageColor: "bg-[#56CCF2]",
    imageText: "Dorflex",
    price: 19.90,
    isOffer: false
  },
  {
    id: "p5",
    category: "Cuidados Pessoais",
    name: "Desodorante Rexona Aero 150ml",
    imageColor: "bg-[#333333]",
    imageText: "Rexona",
    price: 12.90,
    isOffer: false
  },
  {
    id: "p6",
    category: "Cuidados Pessoais",
    name: "Absorvente Intimus Tripla Proteção c/16",
    imageColor: "bg-[#EB5757]",
    imageText: "Intimus",
    price: 6.90,
    isOffer: false
  },
  {
    id: "p7",
    category: "Higiene",
    name: "Shampoo Elseve Hidra Hialurônico 200ml",
    imageColor: "bg-[#BE95C4]",
    imageText: "Elseve",
    price: 17.90,
    isOffer: false
  },
  {
    id: "p8",
    category: "Saúde",
    name: "Ninho Forti+ Integral 380g",
    imageColor: "bg-[#F2C94C]",
    imageText: "Ninho",
    oldPrice: 23.90,
    price: 18.90,
    isOffer: true,
    discount: "-20%"
  }
];
