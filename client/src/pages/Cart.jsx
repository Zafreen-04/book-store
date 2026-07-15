import { Link } from "react-router-dom";

function Cart({
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
}) {

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (

    <div className="cart-page">

      <h1 className="cart-title">
        Cart Page
      </h1>

      {cart.length === 0 ? (

        <h2>Your cart is empty</h2>

      ) : (

        cart.map((item) => (

          <div
            className="cart-item"
            key={item.id}
          >

            <img
              src={item.image}
              alt={item.name}
              className="cart-image"
            />

            <div className="cart-info">

              <h2>{item.name}</h2>

              <p>₹{item.price}</p>

              <div className="quantity-box">

                <button
                  onClick={() =>
                    decreaseQuantity(item.id)
                  }
                >
                  -
                </button>

                <span>
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    increaseQuantity(item.id)
                  }
                >
                  +
                </button>

              </div>

              <br />

              <button
                onClick={() =>
                  removeFromCart(item.id)
                }
              >
                Remove
              </button>

            </div>

          </div>

        ))

      )}

      <h2 className="total">
        Total: ₹{total}
      </h2>

      <Link to="/checkout">

        <button className="checkout-btn">
          Proceed to Checkout
        </button>

      </Link>

    </div>

  );
}

export default Cart;