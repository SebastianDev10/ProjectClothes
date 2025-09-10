import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-logo">
        <img src="/logo/Fashionova-logos_white.png" alt="Fashionova" />
      </div>

      <div className="home-card">
        <h1>Welcome to Fashionova!</h1>
        <p className="home-subtitle">Register today</p>

        
        <a className="home-btn primary" href="/register">
          Go to registration
        </a>

        <p className="home-or">Already have an account?</p>
        <a className="home-btn" href="/login">
          Log in
        </a>
      </div>
    </div>
  );
}

export default Home;
