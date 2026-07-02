import React from "react";

function Fotter() {
  return (
    <div className="container border-top mt-5">
      <div className="row mt-5">
        <div className="col-6">
          <img src="media/logo.svg" alt="Logo" style={{ width: "45%" }} />
          <p>
            {" "}
            &copy; 2010 - 2026 , Not Zerodha Broking Ltd.<br/> All Rights reserved
          </p>
        </div>

        <div className="col">
          <p className="fw-bold">Company</p>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            About
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Products
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Pricing
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Referral Programme
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Careers
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Zerodha.tech
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Press & Media
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Zerodha Cares (CSR)
          </a>
        </div>

        <div className="col">
          <p className="fw-bold">Support</p>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Contact
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Support Portal
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Z-Connect Blog
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            List of Charges
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Downloads & Resources
          </a>
        </div>

        <div className="col">
          <p className="fw-bold">Account</p>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Open an Account
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            Fund Transfer
          </a>

          <a href="#" className="d-block text-decoration-none text-muted mb-2">
            60 Day Challenge
          </a>
        </div>
      </div>
      <div className="container mt-5 pt-4 border-top">
        <p className="text-muted small lh-lg">
          Zerodha Broking Ltd.: Member of NSE & BSE – SEBI Registration no.:
          INZ000031633 CDSL: Depository services through Zerodha Securities Pvt.
          Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading through
          Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration no.:
          INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154, 4th
          Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th
          Phase, Bengaluru – 560078, Karnataka, India. For any complaints
          pertaining to securities broking please write to
          complaints@zerodha.com, for DP related queries ensure you carefully
          read the Risk Disclosure Document as prescribed by SEBI | ICF.
        </p>

        <p className="text-muted small lh-lg">
          Procedure to file a complaint on SEBI SCORES: Register on SCORES
          portal. Mandatory details for filing complaints on SCORES: Name, PAN,
          Address, Mobile Number, E-mail ID. Benefits: Effective Communication,
          Speedy redressal of grievances.
        </p>

        <p className="text-muted small lh-lg">
          Investments in securities market are subject to market risks; read all
          the related documents carefully before investing.
        </p>

        <p className="text-muted small lh-lg">
          "Prevent unauthorised transactions in your account. Update your mobile
          numbers/email IDs with your stock brokers. Receive information of your
          transactions directly from Exchange on your mobile/email at the end of
          the day. Issued in the interest of investors. KYC is one time exercise
          while dealing in securities markets – once KYC is done through a SEBI
          registered intermediary, you need not undergo the same process again
          when you approach another intermediary." Dear Investor, if you are
          subscribing to an IPO, there is no need to issue a cheque. Please
          write the Bank account number and sign the IPO application form to
          authorize your bank to make payment in case of allotment. In case of
          non-allotment the funds will remain in your bank account. As a
          business we do not give stock tips, and have not authorized anyone to
          trade on behalf of others. If you find anyone claiming to be part of
          Zerodha and offering such services, please create a ticket here.
        </p>

        <div className="mt-4">
          <a
            href="#"
            className="text-decoration-none text-muted me-4"
            style={{ fontSize: "14px" }}
          >
            NSE
          </a>

          <a
            href="#"
            className="text-decoration-none text-muted me-4"
            style={{ fontSize: "14px" }}
          >
            BSE
          </a>

          <a
            href="#"
            className="text-decoration-none text-muted me-4"
            style={{ fontSize: "14px" }}
          >
            MCX
          </a>

          <a
            href="#"
            className="text-decoration-none text-muted me-4"
            style={{ fontSize: "14px" }}
          >
            Terms & Conditions
          </a>

          <a
            href="#"
            className="text-decoration-none text-muted me-4"
            style={{ fontSize: "14px" }}
          >
            Policies & Procedures
          </a>

          <a
            href="#"
            className="text-decoration-none text-muted me-4"
            style={{ fontSize: "14px" }}
          >
            Privacy Policy
          </a>

          <a
            href="#"
            className="text-decoration-none text-muted"
            style={{ fontSize: "14px" }}
          >
            Disclosure
          </a>
        </div>
      </div>
    </div>
  );
}

export default Fotter;
