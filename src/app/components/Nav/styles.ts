"use client";

import Link from "next/link";

import { colors } from "@/app/styles";
import styled from "styled-components";

export const Container = styled.div``;

export const Nav = styled.nav`
display: flex;
justify-content: space-between;
align-items: center;
margin-top: 34px;
margin-bottom: 90px;

a{
  text-decoration: none;
  color: ${colors.black};
}

div {
display: flex;
align-items: center;
}
  
a{
margin-right: 16px;
  text-decoration: none;
  color: ${colors.black};

  &:active {
  color: ${colors.green};
  }
  }
}
  
}

`;

export const Image = styled.img`
  width: 26px;
  height: 26px;

  display: block;
  margin-right: 15px;
  cursor: pointer;
`;

export const ContainerLogo = styled.div`
display: flex;
align-items: center;

span {
font-weight: bold;
text-align: center;
}

img {
  display: inline-block
  width: 36px;
  height: 36px;
  margin-right: 8px;
  background-color: ${colors.green};
  border-radius: 5px;
  padding: 8px;
    }
`;
