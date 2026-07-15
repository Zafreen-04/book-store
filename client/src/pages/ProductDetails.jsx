import {
  useParams
} from "react-router-dom";

import {
  useState,
  useEffect
} from "react";

import alchemist from "../assets/alchemist.jpeg";
import atomichabits from "../assets/atomichabits.jpeg";
import harrypotter from "../assets/harrypotter.jpeg";
import richdad from "../assets/richdad.jpeg";
function ProductDetails() {

  const { id } = useParams();

  const products = [

    {
      id:1,
      name:"The Alchemist",
      price:999,
      image:alchemist,
      description:
        "Highly demanding on internet ",
      rating:4.5,
    },

    {
      id:2,
      name:"Atomic Habits",
      price:599,
      image:atomichabits,
      description:
        "Defines the atomic particles.",
      rating:4.2,
    },

    {
      id:3,
      name:"Rich Dad Poor Dad",
      price:999,
      image:richdad,
      description:
        "A thought of a father.",
      rating:5,
    },

    {
      id:4,
      name:"Harry Potter",
      price:509,
      image:harrypotter,
      description:
        "Powerful and intresting adventerious story of a boy.",
      rating:4.8,
    },

  ];

  const product = products.find(
    (item) =>
      item.id === Number(id)
  );

  // LOCAL STORAGE KEY

  const storageKey =
    `reviews-${id}`;

  // DEFAULT REVIEWS

  const defaultReviews = [

    {
      id:1,
      name:"Rahul",
      comment:"Very good product",
      rating:5,
    },

    {
      id:2,
      name:"Priya",
      comment:"Worth buying,amagzed to have",
      rating:4,
    },

  ];

  // LOAD REVIEWS

  const [reviews, setReviews] =
    useState(() => {

      const savedReviews =
        localStorage.getItem(
          storageKey
        );

      return savedReviews
        ? JSON.parse(savedReviews)
        : defaultReviews;

    });

  // SAVE REVIEWS

  useEffect(() => {

    localStorage.setItem(
      storageKey,
      JSON.stringify(reviews)
    );

  }, [reviews, storageKey]);

  // FORM STATES

  const [userName, setUserName] =
    useState("");

  const [userComment,
    setUserComment] =
    useState("");

  const [userRating,
    setUserRating] =
    useState("");

  // ADD REVIEW

  const addReview = () => {

    if(
      userName === "" ||
      userComment === "" ||
      userRating === ""
    ){

      alert("Please fill all fields");

      return;
    }

    const newReview = {

      id:reviews.length + 1,

      name:userName,

      comment:userComment,

      rating:userRating,

    };

    setReviews([
      ...reviews,
      newReview,
    ]);

    setUserName("");
    setUserComment("");
    setUserRating("");

  };

  return (

    <div className="details-page">

      <div className="details-image">

        <img
          src={product.image}
          alt={product.name}
        />

      </div>

      <div className="details-info">

        <h1>{product.name}</h1>

        <h2>₹{product.price}</h2>

        <p>{product.description}</p>

        <div className="rating">
          ⭐ {product.rating}
        </div>

        {/* REVIEWS */}

        <div className="reviews-section">

          <h2>
            Product Reviews
          </h2>

          {reviews.map((review) => (

            <div
              className="review-card"
              key={review.id}
            >

              <h3>
                {review.name}
              </h3>

              <p>
                {review.comment}
              </p>

              <span>
                ⭐ {review.rating}
              </span>

            </div>

          ))}

          {/* ADD REVIEW */}

          <div className="add-review">

            <input
              type="text"
              placeholder="Your Name"
              value={userName}
              onChange={(e) =>
                setUserName(
                  e.target.value
                )
              }
            />

            <textarea
              placeholder="Write Review"
              value={userComment}
              onChange={(e) =>
                setUserComment(
                  e.target.value
                )
              }
            />

            <input
              type="number"
              placeholder="Rating out of 5"
              value={userRating}
              onChange={(e) =>
                setUserRating(
                  e.target.value
                )
              }
            />

            <button
              onClick={addReview}
            >
              Add Review
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default ProductDetails;