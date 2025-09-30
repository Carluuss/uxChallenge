"use client";

import styled from "styled-components";
import { Form } from "../cadastro/styles";
import { Button } from "../components/Button/styles";

export const ContainerForm = styled.div`
  display: flex;
  justify-content: center;

  ${Form} {
    p {
      font-size: 12px;
    }
    
    ${Button}{
        width: 100%;
    }
  }
`;
