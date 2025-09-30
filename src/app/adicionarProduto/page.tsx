"use client";

import { useState } from "react";
import Button from "../components/Button/Button";
import * as S from "./styles";
import { createProduct } from "../services/productService";

const AdicionarProduto = () => {
  const emojiOptions = [
    "📦","📱","💻","⌚","📚","👟","🎧","📷","🎮","🎯",
    "🎲","🎪","🎨","🎭","🎬","🎵","🏠","🚗","✈️","🎒",
    "👕","👗","💄","🧴"
  ];

  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [image, setImage] = useState(emojiOptions[0]);
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("name", name);
  formData.append("price", String(price));
  formData.append("description", description);
  formData.append("image", image); 

  createProduct(formData)
    .then((res) => {
      console.log("Produto criado:", res.data);
    });
};

  return (
    <div className="container">
      <S.Title>Adicionar Produto</S.Title>
      <S.Span>Cadastre um novo produto no marketplace</S.Span>
      <S.ContainerForm>
        <S.Form onSubmit={handleSubmit}>
          <h3>Informações do Produto</h3>
          <p>Preencha os dados do produto que será adicionado ao catálogo</p>

          <div>
            <S.ContainerInput>
              <label>Nome do Produto</label>
              <S.Input
                type="text"
                placeholder="Ex: Smartphone"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </S.ContainerInput>

            <S.ContainerInput>
              <label>Preço</label>
              <S.Input
                type="number"
                placeholder="$ 0,00"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                required
              />
            </S.ContainerInput>
          </div>

          <S.ContainerInput>
            <label>Ícone de Produto</label>
            <S.Select
              value={image}
              onChange={(e) => setImage(e.target.value)}
            >
              {emojiOptions.map((emoji) => (
                <option key={emoji} value={emoji}>
                  {emoji}
                </option>
              ))}
            </S.Select>
          </S.ContainerInput>

          <S.ContainerInput>
            <label>Descrição</label>
            <S.TextArea
              placeholder="Descreva o produto, suas características e benefícios..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </S.ContainerInput>

          {message && <p>{message}</p>}

          <Button type="submit" background="green" color="white">
            Cadastrar Produto
          </Button>
        </S.Form>
      </S.ContainerForm>
    </div>
  );
};

export default AdicionarProduto;
