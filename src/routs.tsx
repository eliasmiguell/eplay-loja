import { Routes, Route } from 'react-router-dom'

import Home from './components/pages/Home'
import Categories from './components/pages/Categories'
import Product from './components/pages/Product'
import Checkout from './components/pages/Checkout'
import Promocoes from './components/pages/promocoes'
import Novidades from './components/pages/novidades'
import Confirmation from './components/pages/Confirmation'

const Rotas = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/categories" element={<Categories />} />
    <Route path="/promocoes" element={<Promocoes />} />
    <Route path="/novidades" element={<Novidades />} />
    <Route path="/product/:id" element={<Product />} />
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/confirmation" element={<Confirmation />} />
  </Routes>
)

export default Rotas
