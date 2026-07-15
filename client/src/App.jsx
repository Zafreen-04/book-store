import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Wishlist from "./pages/Wishlist";

function App() {

  const [cart, setCart] = useState([]);

  const [wishlist, setWishlist] =
    useState([]);

  const [search, setSearch] = useState("");

  const [darkMode, setDarkMode] =
    useState(false);

  const [users, setUsers] = useState([]);

  // REGISTER USER

  const registerUser = (userData) => {

    setUsers([...users, userData]);

  };

  // LOGIN USER

  const loginUser = (email, password) => {

    const foundUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    return foundUser;
  };

  // ADD TO CART

  const addToCart = (product) => {

    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if(existingItem){

      const updatedCart = cart.map(
        (item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
      );

      setCart(updatedCart);

    }else{

      setCart([
        ...cart,
        {
          ...product,
          quantity:1,
        },
      ]);

    }

  };

  // ADD TO WISHLIST

  const addToWishlist = (product) => {

    const existingItem = wishlist.find(
      (item) => item.id === product.id
    );

    if(existingItem){

      alert("Already in Wishlist");

    }else{

      setWishlist([
        ...wishlist,
        product,
      ]);

    }

  };

  // REMOVE WISHLIST

  const removeFromWishlist = (id) => {

    const updatedWishlist =
      wishlist.filter(
        (item) => item.id !== id
      );

    setWishlist(updatedWishlist);

  };

  // REMOVE CART ITEM

  const removeFromCart = (id) => {

    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    setCart(updatedCart);

  };

  // INCREASE QUANTITY

  const increaseQuantity = (id) => {

    const updatedCart = cart.map(
      (item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
    );

    setCart(updatedCart);

  };

  // DECREASE QUANTITY

  const decreaseQuantity = (id) => {

    const updatedCart = cart.map(
      (item) =>
        item.id === id &&
        item.quantity > 1
          ? {
              ...item,
              quantity:
                item.quantity - 1,
            }
          : item
    );

    setCart(updatedCart);

  };

  return (

    <div className={darkMode ? "dark" : ""}>

      <BrowserRouter>

        <Navbar
          cartCount={cart.length}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <Routes>

          <Route
            path="/"
            element={
              <Home
                addToCart={addToCart}
                addToWishlist={
                  addToWishlist
                }
                search={search}
                setSearch={setSearch}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                removeFromCart={
                  removeFromCart
                }
                increaseQuantity={
                  increaseQuantity
                }
                decreaseQuantity={
                  decreaseQuantity
                }
              />
            }
          />

          <Route
            path="/wishlist"
            element={
              <Wishlist
                wishlist={wishlist}
                removeFromWishlist={
                  removeFromWishlist
                }
              />
            }
          />

          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          <Route
            path="/login"
            element={
              <Login
                loginUser={loginUser}
              />
            }
          />

          <Route
            path="/register"
            element={
              <Register
                registerUser={
                  registerUser
                }
              />
            }
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route
            path="/success"
            element={<OrderSuccess />}
          />

        </Routes>

      </BrowserRouter>

    </div>

  );
}

export default App;