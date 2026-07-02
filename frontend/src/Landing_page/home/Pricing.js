import React from "react";

function Pricing() {
  return (
    <div className="container mb-5">
      <div className="row">
        <div className="col-4">
          <h2 className="mb-4">UnBreatable Pricing</h2>
          <p> We Pointed the concept of the discount broking and pricing </p>
          <a href="" className="mx-5" style={{ textDecoration: "none" }}>
            Explore our products{" "}
            <i class="fa-solid fa-arrow-right-arrow-left"></i>{" "}
          </a>
        </div>
        <div className="col-2"></div>
        <div className="col-6">
          <div className="row text-center">
            <div className="col p-2 border">
              <h1>$0</h1>
              <p> Free Equity dilivery and direct mutual funds </p>
            </div>
            <div className="col p-2 border">
              <h1> $20</h1>
              <p> Intrady and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
