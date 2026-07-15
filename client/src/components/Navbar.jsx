import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        background: "#1f2937",
        color: "white",
      }}
    >
      <h2>📚 Book Store</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>
          Cart ({cartCount})
        </Link>

        <Link to="/wishlist" style={{ color: "white", textDecoration: "none" }}>
          Wishlist
        </Link>

        <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
          Login
        </Link>

        <Link to="/register" style={{ color: "white", textDecoration: "none" }}>
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;