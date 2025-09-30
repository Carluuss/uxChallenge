import api from "./api";

export const getCart = () => api.get("/cart");

export const addProductToCart = (productId: string, quantity: number) =>
  api.post("/cart/add-product", { productId, quantity });

export const removeProductFromCart = (productId: string) =>
  api.delete("/cart/remove-product", { data: { productId } });

export const decreaseProductQuantity = (productId: string, quantity: number) =>
  api.patch("/cart/decrease-quantity", { productId, quantity });