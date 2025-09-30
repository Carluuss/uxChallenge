"use client";

import Link from "next/link";
import { Input } from "../adicionarProduto/styles";
import { Form } from "../cadastro/styles";
import Button from "../components/Button/Button";

import { login } from "../services/authService";

import * as S from "./styles";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const response = await login(email, password);
      console.log("Usuário logado:", response.data);
    } catch (err) {
      console.log(error);
    }
  };
  return (
    <div className="container">
      <S.ContainerForm>
        <Form action="" onSubmit={handleSubmit}>
          <h2>Entrar na sua conta</h2>
          <p>Digite suas credencias para acessar o marketplace</p>
          <div>
            <label htmlFor="">E-mail</label>
            <Input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="">Senha</label>
            <Input
              type="password"
              placeholder="Sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" background="green" color="white">
            Entrar
          </Button>
          <span>
            Não tem uma conta? <Link href="/cadastrar">Cadastre-se aqui</Link>
          </span>
        </Form>
      </S.ContainerForm>
    </div>
  );
};

export default Login;
