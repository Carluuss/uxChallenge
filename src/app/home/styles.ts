"use client";

import styled from "styled-components"
import { Button } from "../components/Button/styles";
import { colors } from "../styles";

export const Section = styled.section`
text-align: center;

h1{
font-size: 60px;
}

p {
    margin-top: 20px;
    font-size: 20px;
    color: ${colors.lightGreen};
}

span{
    color: ${colors.green}
}

${Button}{
    margin-top: 16px;
    margin-right: 16px;
}
`

export default Section