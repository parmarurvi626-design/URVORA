
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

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
import AnnouncementBar from "./components/AnnouncementBar";
import Settings from "./components/Settings";
import ProtectedRoute from "./components/ProtectedRoutes";
import Offers from "./components/Offers";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Navbar />
              <Hero />
              <AnnouncementBar />
              <TrustStrip />
              <CategorySection />
              <ProductSection />
              <AboutSection />
              <Footer />
            </div>
          }
        />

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

        <Route
          path="/offers"
          element={
            <div>
              <Navbar />
              <Offers />
              <Footer />
            </div>
          }
        />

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

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <div>
                <Navbar />
                <Settings />
                <Footer />
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
