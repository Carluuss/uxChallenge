"use client";

import { useState } from "react";
import { IMaskInput } from "react-imask";
import Button from "../components/Button/Button";
import { Input } from "../adicionarProduto/styles";
import * as S from "./styles";

const Cadastro = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cpf, setCpf] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("cpf", cpf);
    formData.append("password", password);

    try {
      const res = await fetch("http://localhost:3001/auth/register", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("Usuário cadastrado:", data);
    } catch (err) {
      console.error("Erro ao cadastrar:", err);
    }
  };

  return (
    <div className="container">
      <S.ContainerForm>
        <S.Form onSubmit={handleSubmit}>
          <h2>Criar nova conta</h2>
          <p>Preencha os dados para se juntar ao UXMarket</p>

          <div>
            <label>Nome completo</label>
            <Input
              type="text"
              placeholder="Seu nome completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label>E-mail</label>
            <Input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Telefone</label>
            <S.InputMask
              mask="(00) 00000-0000"
              value={phone}
              onAccept={(value: string) => setPhone(value)}
              placeholder="(00) 99999-9999"
              className="input"
              required
            />
          </div>

          <div>
            <label>CPF</label>
            <S.InputMask
              mask="000.000.000-00"
              value={cpf}
              onAccept={(value: string) => setCpf(value)}
              placeholder="000.000.000-00"
              className="input"
              required
            />
          </div>

          <div>
            <label>Senha</label>
            <Input
              type="password"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Confirme sua senha</label>
            <Input
              type="password"
              placeholder="Confirme sua senha"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" background="green" color="white">
            Criar conta
          </Button>

          <span>
            Já tem uma conta? <a href="/login">Faça login</a>
          </span>
        </S.Form>
      </S.ContainerForm>
    </div>
  );
};

export default Cadastro;
