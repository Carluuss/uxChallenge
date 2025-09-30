"use client";

import styled from "styled-components";
import { colors } from "../styles";
import { Input } from "../adicionarProduto/styles";
import { Button } from "../components/Button/styles";
import { IMaskInput } from "react-imask";

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  max-width: 350px;
  width: 100%;
  border: 1px solid ${colors.lightGreen};
  border-radius: 5px;

  div {
    display: flex;
    flex-direction: column;
    width: 100%;
    margin-bottom: 10px;
  }

  span,
  label,
  ${Input}, ${Button} {
    margin-top: 10px;
  }

  ${Button} {
    width: 100%;
  }

  ${Input} {
    padding: 10px 5px;
    outline: none;

    &:focus {
      border: 3px solid ${colors.lightGreen};
    }
  }

  p {
    font-size: 14px;
    color: ${colors.lightGreen};
  }

  span,
  label {
    font-size: 14px;
  }

  a {
    text-decoration: none;
    color: ${colors.green};
  }
`;

export const ContainerForm = styled.div`
  display: flex;
  justify-content: center;
`;

export const InputMask = styled(IMaskInput)`
  padding: 10px 5px;
   max-width: 350px;
  color: ${colors.lightGreen};
  border: 1px solid transparent;
  border-radius: 5px;
    outline: none;
margin-top: 10px;
    &:focus {
      border: 3px solid ${colors.lightGreen};
    }
  }
`;
