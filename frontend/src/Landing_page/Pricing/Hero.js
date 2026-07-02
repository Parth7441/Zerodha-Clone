import React from "react";

function Hero() {
  return (
    <div className="container mt-5">
      {/* Demat AMC Section */}
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4">Demat AMC (Annual Maintenance Charge)</h1>

          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Value of holdings</th>
                <th>AMC</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Up to ₹4 lakh</td>
                <td>
                  <span className="badge bg-success">FREE*</span>
                </td>
              </tr>
              <tr>
                <td>₹4 lakh - ₹10 lakh</td>
                <td>₹100 per year, charged quarterly*</td>
              </tr>
              <tr>
                <td>Above ₹10 lakh</td>
                <td>₹300 per year, charged quarterly</td>
              </tr>
            </tbody>
          </table>

          <p
            className="mt-3"
            style={{ fontSize: "1rem", lineHeight: "1.8" }}
          >
            * Lower AMC is applicable only if the account qualifies as a Basic
            Services Demat Account (BSDA). BSDA account holders cannot hold more
            than one demat account. To learn more about BSDA,{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              click here.
            </a>
          </p>
        </div>
      </div>

      {/* Spacer */}
      <div className="my-5"></div>

      {/* Optional Services Section */}
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4">
            Charges for optional value added services
          </h1>

          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Service</th>
                <th>Billing Frequency</th>
                <th>Charges</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Tickertape</td>
                <td>Monthly / Annual</td>
                <td>Free: 0 | Pro: 249/2399</td>
              </tr>
              <tr>
                <td>Smallcase</td>
                <td>Per transaction</td>
                <td>Buy & Invest More: 100 | SIP: 10</td>
              </tr>
              <tr>
                <td>Kite Connect</td>
                <td>Monthly</td>
                <td>Connect: 500 | Personal: Free</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Hero;
