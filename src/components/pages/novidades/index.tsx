import { useGetSoonQuery } from '../../../services/api'
import Banner from '../../Banner'

import ProductList from '../../Product/ProductList'

const Novidades = () => {
  const { data: soonGames } = useGetSoonQuery()
  if (soonGames) {
    return (
      <>
        <Banner />
        <ProductList
          games={soonGames}
          title={'Novidades'}
          background={'back'}
          id={'coming-soon'}
        />
      </>
    )
  }
  return <h4>Carregando...</h4>
}

export default Novidades
