import React from "react";

function Brokerage() {
  return (
    <div className="container">
      {/* Heading Section */}
      <div className="row p-5 text-center">
        <h1 className="fs-1 mt-4">Charges</h1>
        <p className="text-muted fs-3">List of all charges and taxes</p>
      </div>

      {/* Pricing Cards */}
      <div
        className="row text-center p-5"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        {/* Card 1 */}
        <div className="col-4">
          <img
            src="media/pricing0.svg"
            alt="Free Equity Delivery"
            className="img-fluid mb-4"
            style={{ width: "65%" }}
          />
          <h2 className="mb-3">Free equity delivery</h2>
          <p className="text-muted">
            All equity delivery investments (NSE, BSE),
            <br />
            are absolutely free — ₹ 0 brokerage.
          </p>
        </div>

        {/* Card 2 */}
        <div className="col-4">
          <img
            src="media/pricing0.svg"
            alt="Intraday and F&O trades"
            className="img-fluid mb-4"
            style={{ width: "65%" }}
          />
          <h2 className="mb-3">Intraday and F&O trades</h2>
          <p className="text-muted">
            Flat ₹20 or 0.03% (whichever is lower) per
            <br />
            executed order on intraday trades across
            <br />
            equity, currency, and commodity trades. Flat
            <br />
            ₹20 on all option trades.
          </p>
        </div>

        {/* Card 3 */}
        <div className="col-4">
          <img
            src="media/pricing0.svg"
            alt="Free Direct MF"
            className="img-fluid mb-4"
            style={{ width: "65%" }}
          />
          <h2 className="mb-3">Free direct MF</h2>
          <p className="text-muted">
            All direct mutual fund investments are
            <br />
            absolutely free — ₹ 0 commissions & DP
            <br />
            charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;