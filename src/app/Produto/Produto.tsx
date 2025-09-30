import Button from "../components/Button/Button";
import * as S from "./styles";

type Props = {
  name: string;
  price: number;
  description: string;
  imagem: string;
};

const Produto = ({ name , price, description,  imagem}: Props) => {
  return (
    <S.Card>
      <S.Image>{imagem}</S.Image>
      <div>
        <S.Title>{name}</S.Title>
      </div>
      <S.Description>{description}</S.Description>
      <S.Price>{price}</S.Price>
      <Button background="green" color="white">Adicionar Carrinho</Button>
    </S.Card>
  );
};

export default Produto;
