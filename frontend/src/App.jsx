
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Hero from './components/Hero';
import Category from './components/Category';
import BestSellers from './components/BestSellers';
import Footer from './components/Footer';
import ProductDetails from './components/ProductDetails';
import Shop from './components/Shop';
import { CartProvider } from './context/CartContext';
import Cart from './components/Cart';
import Checkout from './components/Checkout';

function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Category />
      <BestSellers />
      <Footer />
    </>
  );
}

function ProductPage() {
  return (
    <>
      <Header />
      <ProductDetails />
      <Footer />
    </>
  );
}

function ShopPage() {
  return (
    <>
      <Header />
      <Shop />
      <Footer />
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductPage />} />

          <Route
            path="/cart"
            element={
              <>
                <Header />
                <Cart />
                <Footer />
              </>
            }
          />

          <Route
            path="/checkout"
            element={
              <>
                <Header />
                <Checkout />
                <Footer />
              </>
            }
          />

          <Route
            path="*"
            element={
              <>
                <Header />
                <main className="container py-5 text-center">
                  <h2>404 - Page Not Found</h2>
                  <a href="/">Return Home</a>
                </main>
                <Footer />
              </>
            }
          />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
