
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import CategorySection from "./components/CategorySection";
import ProductSection from "./components/ProductSection";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import ProductDetails from "./components/ProductDetails";
import Bag from "./components/Bag";
import Checkout from "./components/Checkout";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ForgotPassword from "./components/ForgotPassword";
import OurStory from "./components/OurStory";
import ResetPassword from "./components/ResetPassword";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>

      {/* Home Page */}
      <Route
        path="/"
        element={
          <div>
            <Navbar />
            <Hero />
            <TrustStrip />
            <CategorySection />
            <ProductSection />
            <AboutSection />
            <Footer />
          </div>
        }
      />

      {/* Product Details Page */}
      <Route
        path="/product/:id"
        element={
          <div>
            <Navbar />
            <ProductDetails />
            <Footer />
          </div>
        }
      />

      {/* Bag Page */}
      <Route
        path="/bag"
        element={
          <div>
            <Navbar />
            <Bag />
            <Footer />
          </div>
        }
      />

      {/* Checkout Page */}
      <Route
        path="/checkout"
        element={
          <div>
            <Navbar />
            <Checkout />
            <Footer />
          </div>
        }
      />

      {/* Login Page */}
      <Route
        path="/login"
        element={
          <div>
            <Navbar />
            <Login />
            <Footer />
          </div>
        }
      />

      {/* Signup Page */}
      <Route
        path="/signup"
        element={
          <div>
            <Navbar />
            <Signup />
            <Footer />
          </div>
        }
      />

      {/* Forgot Password Page */}
      <Route
        path="/forgot-password"
        element={
          <div>
            <Navbar />
            <ForgotPassword />
            <Footer />
          </div>
        }
      />

      {/* Our Story Page */}
      <Route
        path="/our-story"
        element={
          <div>
            <Navbar />
            <OurStory />
            <Footer />
          </div>
        }
      />

      {/* Reset Password Page */}
      <Route
        path="/reset-password"
        element={
          <div>
            <Navbar />
            <ResetPassword />
            <Footer />
          </div>
        }
      />

    </Routes>
  );
}

export default App;
