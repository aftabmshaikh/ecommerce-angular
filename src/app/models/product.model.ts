export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
  stock: number;
  rating: number;
  reviews: any[]; // Replace 'any' with a proper Review model if you have one
  discount?: number; // Optional discount property
}

export interface ProductListResponse {
  content: Product[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
