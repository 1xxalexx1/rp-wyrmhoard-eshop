export interface Category {
  id: number;
  name: string;
}
export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category_id: number;
  category: Category;
}
export interface CartLine {
  product: Product;
  amount: number;
}
