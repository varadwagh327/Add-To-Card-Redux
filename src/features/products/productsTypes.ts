export interface Product {
  id: string;
  name: string;
  category: string;
  cost: number;
  expiryDate: string;
}

export interface ProductsState {
  products: Product[];
}