import './App.css'
import ProductsPage from './features/products/ProductsPage'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
  function App() {

    return (
      <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProductsPage />} />
        </Routes>
      </BrowserRouter>
      </>
    )
  }

export default App
