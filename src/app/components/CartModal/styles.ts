"user client"

import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);

  display: flex;
  align-items: center;
  justify-content: center;

  z-index: 1000;
`;

export const Modal = styled.div`
  background: white;
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 10px;
  width: 240px;
  height: auto;
  overflow-y: auto;
`;

export const Items = styled.div`
  margin: 15px 0;
  display: flex;
  flex-direction: column;

`;

export const Item = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: column;

  padding: 5px 0;
  border-bottom: 1px solid #eee;
`;

export const Footer = styled.div`
  margin-top: 15px;
    display: flex;
  justify-content: space-between;
  flex-direction: column;
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 10px;

  button {
    padding: 8px 12px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }

  button:first-child {
    background: #ccc;
  }

  button:last-child {
    background: #2ecc71;
    color: white;
  }

  button:disabled {
    background: #aaa;
    cursor: not-allowed;
  }
`;