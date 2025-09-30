import styled from "styled-components";
import { colors } from ".";

export const BarraDePesquisa = styled.input`
  max-width: 350px;
  color: ${colors.lightGreen};
  border: 1px solid transparent;
  border-radius: 5px;
    margin-top: 10px;
   padding: 10px 5px;
    outline: none;

    &:focus {
      border: 3px solid ${colors.lightGreen};
    }
`

export const Text = styled.p`
    color: ${colors.lightGreen};
`