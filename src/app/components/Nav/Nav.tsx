'use client'

import Link from "next/link";
import * as S from "./styles";
import CartModal from "../CartModal/CartModal";
import { useState } from "react";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const items = [
    { id: 1, name: "Camiseta", price: 79.9, quantity: 2 },
    { id: 2, name: "Tênis", price: 199.9, quantity: 1 },
  ];
  return (
    <div className="container">
      <S.Nav>
        <Link href="/home">
          <S.ContainerLogo>
            <div>
              <img
                src="/carrinho-de-compras.svg"
                alt="Logo Carrinho de compras"
              />
            </div>
            <span>UXMarket</span>
          </S.ContainerLogo>
        </Link>
        <div>
          <Link href="/">Produtos</Link>
          <Link href="/adicionarProduto">Adicionar Produto</Link>
        </div>
        <div>
          <S.Image src="/carrinho-de-compras.svg" onClick={() => setIsOpen(true)}/>
          <CartModal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            items={items}
            onCheckout={() => alert("Compra finalizada!")}
          />
          <Link href="/login">Login</Link>
          <Link href="/cadastro">Cadastro</Link>
        </div>
      </S.Nav>
    </div>
  );
};

export default Nav;
