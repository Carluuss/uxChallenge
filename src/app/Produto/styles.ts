'use client'

import styled from "styled-components"
import { colors } from "../styles"

export const Card = styled.div`
 background-color: ${colors.white};
 border: 1px solid ${colors.lightGreen};
  border-radius: 8px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  div{
    display: flex;
    justify-content: space-between;
  }
`

export const Image = styled.span`
font-size: 64px;
text-align: center;
padding: 64px;
background-color: ${colors.ligthGreenV2};
`

export const Title = styled.h3`
color: ${colors.darkGreen};
margin-top: 16px;
`
export const Raiting = styled.span`
  margin-top: 10px;
`
export const Description = styled.p`
  color: ${colors.lightGreen};
  font-size: 14px;
  margin-top: 6px;
`
export const Price = styled.p`
  margin-top: 10px;  
font-size: 24px;
  font-weight: bold;
  color: ${colors.green};
`