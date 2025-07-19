import { useGetOnSaleQuery } from '../../../services/api'
import Banner from '../../Banner'
import ProductList from '../../Product/ProductList'

const Promocoes = () => {
  const { data: onseleGames } = useGetOnSaleQuery()

  if (onseleGames) {
    return (
      <>
        <Banner />
        <ProductList
          games={onseleGames}
          title={'Promoções'}
          background={'gray'}
          id={'on-sale'}
        />
      </>
    )
  }
  return <h4>Carregando...</h4>
}

export default Promocoes
