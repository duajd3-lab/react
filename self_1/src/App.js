import './App.css';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import Product from './pages/Product';
import ProductView from './pages/ProductView';
import './css/index.scss'
import ProductList from './pages/ProductList';

//css (index.css)
//data (product.json)
//pages (Product.js/ProductView.js)

function App() {
  return (
    <Router>
      <main>
        <Routes>
          <Route path='/' element={<Product/>} />
          <Route path='/view/:id' element={<ProductView/>} />
          <Route path='/list' element={<ProductList/>} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
