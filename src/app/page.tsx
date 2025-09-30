'use client'

import { useState } from "react";
import Lista from "./components/Lista/Lista";
import Item from "./models/item";

import * as S from "./styles/styles"

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

const mockProducts: Item[] = [
  {
    id: "1",
    name: "Smartphone Galaxy Pro",
    price: 899.99,
    image: "📱",
    description: "Último modelo com câmera profissional",
  },
  {
    id: "2",
    name: "Tênis Esportivo Running",
    price: 299.99,
    image: "👟",
    description: "Conforto e performance para corridas",
  },
  {
    id: "3",
    name: "Fone Bluetooth Premium",
    price: 199.99,
    image: "🎧",
    description: "Cancelamento de ruído ativo",
  },
  {
    id: "4",
    name: "Mochila Adventure 40L",
    price: 159.99,
    image: "🎒",
    description: "Resistente à água para aventuras",
  },
  {
    id: "5",
    name: "Relógio Smart Fitness",
    price: 249.99,
    image: "⌚",
    description: "Monitor cardíaco e GPS integrado",
  },
  {
    id: "6",
    name: "Livro: Desenvolvimento Web",
    price: 89.99,
    image: "📚",
    description: "Guia completo para desenvolvedores",
  }
];

const Produtos = () => {
  const [search, setSearch] = useState(""); const filteredProducts = mockProducts.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) );
  
    return(
        <div className="container">
            <h2>Produtos</h2>
            <p>Descubra os melhores do nosso marketplace</p>
        <S.BarraDePesquisa value={search} onChange={(e) => setSearch(e.target.value)} type="text"  placeholder="Buscar produtos..." />
        <Lista item={filteredProducts}  />
        </div>
    )

}

export default Produtos