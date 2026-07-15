import { Link } from "react-router-dom";

function OrderSuccess() {

  return (

    <div className="success-page">

      <div className="success-box">

        <h1>Order Successful 🎉</h1>

        <p>
          Thank you for shopping with us.
        </p>

        <Link to="/">

          <button>
            Continue Shopping
          </button>

        </Link>

      </div>

    </div>

  );
}

export default OrderSuccess;