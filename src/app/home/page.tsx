import Button from '../components/Button/Button'
import * as S from './styles'

const Home = () => {
  return (
    <div className="container">
      <S.Section>
      <h1>Bem-vindo ao <span>UXMarket</span></h1>
      <p>O marketplace sustentável onde você encontra os melhores produtos com qualidade e responsabilidade ambiental</p>
      <div>
        <Button color='white' size='large' background='green'>Explorar Produtos</Button>
        <Button color='black' size='large' background='white'>Cadastre-se Grátis</Button>
      </div>
      </S.Section>
    </div>
  )
}

export default Home