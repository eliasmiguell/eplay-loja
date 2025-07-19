import Banner from '../../Banner'
import ProductList from '../../Product/ProductList'

import {
  useGetOnSaleQuery,
  useGetSoonQuery,
  useGetFeaturedGameQuery,
  useGetActionGamesQuery,
  useGetSportGamesQuery,
  useGetRpgGamesQuery,
  useGetFightGamesQuery,
  useGetGameQuery,
  useGetSilutationGamesQuery
} from '../../../services/api'

export interface GalleryItem {
  type: 'image' | 'Video'
  url: string
}
export type Game = {
  id: number
  name: string
  description: string
  release_date?: string
  prices: {
    discont?: number
    old?: number
    current?: number
  }
  details: {
    category: string
    system: string
    developer: string
    publisher: string
    languages: string[]
  }
  media: {
    thumbnail: string
    cover: string
    gallery: GalleryItem[]
  }
}

const Home = () => {
  const { data: onseleGames } = useGetOnSaleQuery()
  const { data: soonGames } = useGetSoonQuery()
  const { data: featuredGame } = useGetFeaturedGameQuery()
  const { data: actionGames } = useGetActionGamesQuery()
  const { data: sportGames } = useGetSportGamesQuery()
  const { data: rpgGames } = useGetRpgGamesQuery()
  const { data: fightGames } = useGetFightGamesQuery()
  const { data: game } = useGetGameQuery('1')
  const { data: silutationGames } = useGetSilutationGamesQuery()
  console.log('featuredGame', featuredGame)
  console.log('actionGames', actionGames)
  console.log('sportGames', sportGames)
  console.log('rpgGames', rpgGames)
  console.log('fightGames', fightGames)
  console.log('game', game)
  if (onseleGames && soonGames) {
    return (
      <>
        <Banner />
        <ProductList
          games={onseleGames}
          title={'Promoções'}
          background={'gray'}
          id={'on-sale'}
        />
        <ProductList
          games={soonGames}
          title={'Em breve'}
          background={'back'}
          id={'coming-soon'}
        />
      </>
    )
  }
  return <h4>Carregando...</h4>
}
export default Home
