import './App.css'
import Header from './components/Header'
import CartPage from './features/cart/cartPage'
import ProductsPage from './features/products/ProductsPage'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import WalletPage from './features/wallet/walletPage'
import CheckoutPage from './features/checkout/CheckoutPage'
  function App() {

    return (
      <>
      <BrowserRouter>
            <div className=" w-full min-h-screen flex flex-col">

      <Header/>
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wallet" element={<WalletPage />} />
          <Route path="/checkcout" element={<CheckoutPage />} />
        </Routes>
      </div>
      </BrowserRouter>
      </>
    )
  }

export default App
