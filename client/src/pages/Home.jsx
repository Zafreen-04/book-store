import { useState } from "react";

import ProductCard from "../components/ProductCard";

import alchemist from "../assets/alchemist.jpeg";
import atomichabits from "../assets/atomichabits.jpeg";
import harrypotter from "../assets/harrypotter.jpeg";
import richdad from "../assets/richdad.jpeg";


function Home({
  addToCart,
  addToWishlist,
  search,
  setSearch,
}) {

  const [category, setCategory] =
    useState("All");

  const [sortOrder, setSortOrder] =
    useState("");

  const products = [

    {
      id:1,
      name:"The Alchemist",
      price:999,
      image:alchemist,
      category:"Fiction",
      rating:4.5,
      stock:10,
    },

    {
      id:2,
      name:"Atomic Habits",
      price:599,
      image:atomichabits,
      category:"Self Help",
      rating:4.2,
      stock:5,
    },

    {
      id:3,
      name:"Harry Potter",
      price:999,
      image:harrypotter,
      category:"Fantasy",
      rating:5,
      stock:0,
    },

    {
      id:4,
      name:"Rich Dad Poor Dad",
      price:509,
      image:richdad,
      category:"Finance",
      rating:4.8,
      stock:2,
    },

  ];

  let filteredProducts =
    products.filter((product) => {

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        product.category === category;

      return (
        matchesSearch &&
        matchesCategory
      );

    });

  // SORTING

  if(sortOrder === "lowToHigh"){

    filteredProducts.sort(
      (a,b) => a.price - b.price
    );

  }

  if(sortOrder === "highToLow"){

    filteredProducts.sort(
      (a,b) => b.price - a.price
    );

  }

  return (

    <div>

      {/* SEARCH */}

      <div className="search-box">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      {/* CATEGORIES */}

      <div className="categories">

        <button
          onClick={() =>
            setCategory("All")
          }
        >
          All
        </button>

        <button
          onClick={() =>
            setCategory("Fiction")
          }
        >
          Fiction
        </button>

        <button
          onClick={() =>
            setCategory("Self Help")
          }
        >
          Self Help
        </button>

        <button
          onClick={() =>
            setCategory("Fantasy")
          }
        >
          Fantasy
        </button>

        <button
          onClick={() =>
            setCategory("Finance")
          }
        >
          Finance
        </button>

      </div>

      {/* SORTING */}

      <div className="sorting">

        <select
          onChange={(e) =>
            setSortOrder(
              e.target.value
            )
          }
        >

          <option value="">
            Sort By
          </option>

          <option value="lowToHigh">
            Price Low to High
          </option>

          <option value="highToLow">
            Price High to Low
          </option>

        </select>

      </div>

      {/* PRODUCTS */}

      <div className="products-container">

        {filteredProducts.map(
          (product) => (

            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              addToWishlist={
                addToWishlist
              }
            />

          )
        )}

      </div>

    </div>

  );
}

export default Home;