"use client";

import styled from "styled-components";
import { Button } from "../components/Button/styles";
import { colors } from "../styles";

export const ContainerForm = styled.div`
  display: flex;
  justify-content: center;

  input,
  select {
    padding: 10px;
  }
`;

export const Title = styled.h2`
  font-size: 30px;
`;
export const Span = styled.p`
  font-size: 16px;
  color: ${colors.lightGreen};
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin-top: 16px;
  padding: 10px;
  border-radius: 5px;
  border: 1px solid ${colors.lightGreen};

  div {
    display: flex;
  }

  h3 {
    margin-top: 10px;
    font-size: 24px;
  }

  p {
    color: ${colors.lightGreen};
    margin-bottom: 26px;
  }

  label,
  textarea,
  input,
  select {
    margin-bottom: 10px;
    outline: none;

    &:focus {
      border: 3px solid ${colors.lightGreen};
    }
  }

  ${Button} {
  }
`;

export const ContainerInput = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

export const Input = styled.input`
  max-width: 350px;
  color: ${colors.lightGreen};
  border: 1px solid transparent;
  border-radius: 5px;
`;

export const Select = styled.select`
  max-width: 250px;
  width: 100%;
  color: ${colors.lightGreen};
  border: 1px solid transparent;
  outline: none;
  border-radius: 5px;

  &:focus {
    border: 3px solid ${colors.lightGreen};
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  height: 150px;
  padding: 12px;
  box-sizing: border-box;
  border: 2px solid #ccc;
  border-radius: 4px;
  font-size: 16px;
  resize: none;
`;
