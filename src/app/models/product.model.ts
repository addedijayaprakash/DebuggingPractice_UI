// src/app/models/product.model.ts
export interface Product {
  productId: number;        // unique id from backend (ProductId in C#)
  productName: string;      // product name (ProductName in C#)
  description: string | null; // optional description
}