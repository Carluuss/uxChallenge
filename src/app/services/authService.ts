import api from "./api";

export const login = (email: string, password: string) => {
  return api.post("/auth/login", { email, password });
};

export const register = (user: {
  name: string;
  email: string;
  password: string;
  phone: string;
  cpf: string;
}) => {
  return api.post("/auth/register", user);
};