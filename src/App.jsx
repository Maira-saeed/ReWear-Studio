
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import ProductDetails from "./pages/ProductDetails";
import Categories from "./pages/Categories";
import UpcycleIdeas from "./pages/UpcycleIdeas";
import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import UploadItem from "./pages/UploadItem";
import Wishlist from "./pages/Wishlist";
import Contact from "./pages/Contact";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Profile from "./pages/Profile";

function App() {
  const basename =
    window.location.hostname === "maira-saeed.github.io"
      ? "/ReWear-Studio"
      : "/";

  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/upcycle-ideas" element={<UpcycleIdeas />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/upload-item" element={<UploadItem />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/checkout/:id" element={<Checkout />} />
        <Route
          path="/order-confirmation/:id"
          element={<OrderConfirmation />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
