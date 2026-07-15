import { useState } from "react";

import { useNavigate } from "react-router-dom";

function Checkout() {

  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [address, setAddress] = useState("");

  const [phone, setPhone] = useState("");

  const [paymentMethod, setPaymentMethod] =
    useState("Cash on Delivery");

  const handleOrder = () => {

    if(
      name === "" ||
      address === "" ||
      phone === ""
    ){

      alert("Please fill all details");

    }else{

      alert(
        "Payment Method: " + paymentMethod
      );

      navigate("/success");

    }

  };

  return (

    <div className="checkout-page">

      <div className="checkout-box">

        <h1>Checkout</h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <textarea
          placeholder="Enter Address"
          value={address}
          onChange={(e) =>
            setAddress(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Enter Phone Number"
          value={phone}
          onChange={(e) =>
            setPhone(e.target.value)
          }
        />

        <div className="payment-section">

          <h2>Select Payment Method</h2>

          <label>

            <input
              type="radio"
              value="Cash on Delivery"
              checked={
                paymentMethod ===
                "Cash on Delivery"
              }
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            />

            Cash on Delivery

          </label>

          <label>

            <input
              type="radio"
              value="UPI"
              checked={
                paymentMethod === "UPI"
              }
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            />

            UPI

          </label>

          <label>

            <input
              type="radio"
              value="Credit Card"
              checked={
                paymentMethod ===
                "Credit Card"
              }
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            />

            Credit Card

          </label>

        </div>

        <button onClick={handleOrder}>
          Place Order
        </button>

      </div>

    </div>

  );
}

export default Checkout;