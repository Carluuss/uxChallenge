import * as S from './styles'

export type ButtonProps = {
    type?: "button" | "submit"
    size?: "large"| "small"
    background: "white" | "green"
    color: "black" | "white"
    children: string
    onClick?: () => void
    disabled?: boolean
}

const Button = ({type = "button", size = "small", color = "black", background = "green", children}: ButtonProps) => {
    return(
        <S.Button color={color} background={background} type={type} size={size}>
            {children}
        </S.Button>

    )
}

export default Button