import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"

import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import ProductList from "./Pages/ProductList"
import ProductDetails from "./Pages/ProductDetails"
import Navbar from "./Components/Navbar"
import Footer from "./Components/Footer"
import CartPage from "./Pages/CartPage"
import CheckoutPage from "./Pages/CheckoutPage"
import Login from "./Pages/Login"
import Signup from "./Pages/Signup"
import PrivateRouter from "./Components/PrivateRouter"
import Profile from "./Pages/Profile"

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="grow">
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<CartPage />} />
            <Route element={<PrivateRouter />}>
              <Route path="/checkout" element={<CheckoutPage />} />
            </Route>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route element={<PrivateRouter />}>
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
