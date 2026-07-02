import React from "react";

function Hero() {
  return (
    <div className="container mb-5">
      <div className="row text-center">
        <img src="media/homeHero.png" alt="Hero image" />
        <h1 className="mt-5"> Invest in everything</h1>
        <p> Online platform to invest in stocks, derivetives, mutual funds</p>
      <button
          className="btn btn-primary fs-5 px-4 py-2 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Sign Up Now
        </button>
      </div>
    </div>
  );
}

export default Hero;
