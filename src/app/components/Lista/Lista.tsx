import Item from '@/app/models/item'
import Produto from '@/app/Produto/Produto'

import * as S from './styles'

export type Props = {
  item: Item[]
}

const Lista = ({ item }: Props) => (
    <div>
      <div className="container">
        <S.ListaDeItem>
          {item.map((item) => (
            <Produto
              key={item.id}
              name={item.name}
              price={item.price}
              description={item.description}
              imagem={item.image}
            />
          ))}
        </S.ListaDeItem>
      </div>
    </div>
)
export default Lista
