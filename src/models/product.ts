export type ProductStatus = "active" | "inactive" | "archived";

export interface Product {
  name: string;
  productImg?: string;
  price: number;
  quantity: number;
  status?: ProductStatus;
  description?: string;
  createdAt?: FirebaseFirestore.Timestamp | string;
  updatedAt?: FirebaseFirestore.Timestamp | string;
}
