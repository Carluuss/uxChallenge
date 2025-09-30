'use client'

import styled from "styled-components"

import { colors } from "@/app/styles"

import { ButtonProps } from '@/app/components/Button/Button'

export const Button = styled.button<ButtonProps>`
background-color: ${(props) =>
    props.background  ? colors[props.background] : 'transparent'};
color: ${(props) => props.color === "black" ? "black" : "white"};
padding: ${(props) => props.size === "large" ? "16px" : "8px"};
border-radius: 5px;
border: none;
font-size: 14px;
font-weight: bold;
cursor: pointer;
`