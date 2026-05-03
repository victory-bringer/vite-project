import {Routes, Route} from 'react-router-dom';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import NotFound from './pages/NotFound.jsx';


function App() {
  return (
    <Routes>

      <Route path={'/'} element={<Home/>} />
      <Route path={'/products'} element={<Products/>} />
      <Route path={'/products/:id'} element={<ProductDetail/>} />

        <Route path={'*'} element={<NotFound/>}/>
    </Routes>
  )
}

export default App;
