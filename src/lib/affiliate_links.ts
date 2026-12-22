export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  affiliateUrl: string;
  store: string;
  category: "tech" | "books" | "stationery";
}

export const RECOMMENDED_PRODUCTS: Product[] = [];
