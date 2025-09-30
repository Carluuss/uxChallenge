import api from "./api";

export interface ProductFilter {
  name?: string;
  description?: string;
  price?: number;
  image?: string; 
}

export interface ProductData {
  name: string;
  description: string;
  image: string; 
  price: number;
}

export const getProducts = (params?: ProductFilter) => {
  return api.get("/products", { params });
};

export const getProductById = (id: string) => {
  return api.get(`/products/${id}`);
};

export const createProduct = (formData: FormData) => {
  return api.post("/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const updateProduct = (id: string, formData: FormData) => {
  return api.put(`/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const deleteProduct = (id: string) => {
  return api.delete(`/products/${id}`);
};
