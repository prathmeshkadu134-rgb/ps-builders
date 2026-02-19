import React, { useState } from 'react'; // Added useState
import './Header.css';

const Header = () => {
  const [menuOpened, setMenuOpened] = useState(false);

  return (
    <section className="h-wrap">
      <div className="h-container">
        <img src="src/assets/newlogo.png" alt="logo" width={100} />
      </div>

      {/* Logic to toggle class based on state */}
      <div className={`h-menu ${menuOpened ? "opened" : ""}`}>
        <a href="/">Residencies</a>
        <a href="/value">Our Value</a>
        <a href="/contact">Contact Us</a>
        <a href="/getstart">Get Started</a>
        <button className="cnt-btn">
          <a href="/contact">Contact</a>
        </button>
      </div>

      {/* Hamburger Icon for Mobile */}
      <div className="menu-icon" onClick={() => setMenuOpened(!menuOpened)}>
        {menuOpened ? "✖" : "☰"}
      </div>
    </section>
  );
};

export default Header;