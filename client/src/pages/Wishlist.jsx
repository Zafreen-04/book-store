function Wishlist({
  wishlist,
  removeFromWishlist,
}) {

  return (

    <div className="wishlist-page">

      <h1 className="wishlist-title">
        Wishlist ❤️
      </h1>

      {wishlist.length === 0 ? (

        <h2>No wishlist items</h2>

      ) : (

        wishlist.map((item) => (

          <div
            className="wishlist-item"
            key={item.id}
          >

            <img
              src={item.image}
              alt={item.name}
            />

            <div>

              <h2>{item.name}</h2>

              <p>₹{item.price}</p>

              <button
                onClick={() =>
                  removeFromWishlist(
                    item.id
                  )
                }
              >
                Remove
              </button>

            </div>

          </div>

        ))

      )}

    </div>

  );
}

export default Wishlist;