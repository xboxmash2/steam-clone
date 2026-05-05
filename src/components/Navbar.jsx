import React from "react";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">Steam</h1>
      <ul>
        <li>Store</li>
        <li>Library</li>
        <li>Community</li>
        <li>Profile</li>
      </ul>
    </nav>
  );
}

export default Navbar;
