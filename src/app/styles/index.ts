"use client";

import { createGlobalStyle } from "styled-components";

export const colors = {
  white: '#eeeeeeff',
  black: '#111111',
  background: '#f0f3f0ff',
  green: '#189a4e',
  ligthGreenV2: '#eefaebff',
  lightGreen: '#7b9d89',
  darkGreen: '#0a5027ff',
  red: '#E21111',
}

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    list-style: none;
    box-sizing: border-box;
    font-family: Roboto, sans-serif;
  }

  body {
    padding-bottom: 80px;
    background-color: ${colors.background};
  }

  .container {
    max-width: 1024px;
    width: 100%;
    margin: 0 auto;

    @media (max-width: 1024px) {
      max-width: 80%;
    }
  }
`