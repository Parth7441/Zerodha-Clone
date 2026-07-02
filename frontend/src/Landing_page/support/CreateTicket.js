import React from "react";

function CreateTicket() {
  const quickLinks = [
    "Track account opening",
    "Track segment activation",
    "Intraday margins",
    "Kite user manual",
  ];

  const categories = [
    {
      title: "Account Opening",
      items: [
        "Resident individual",
        "Minor",
        "Non Resident Indian (NRI)",
        "Company, Partnership, HUF and LLP",
        "Glossary",
      ],
    },
    {
      title: "Your Zerodha Account",
      items: [
        "Your Profile",
        "Account modification",
        "Client Master Report (CMR) and Depository Participant (DP)",
        "Nomination",
        "Transfer and conversion of securities",
      ],
    },
    {
      title: "Kite",
      items: [
        "IPO",
        "Trading FAQs",
        "Margin Trading Facility (MTF) and Margins",
        "Charts and orders",
        "Alerts and Nudges",
      ],
    },
    {
      title: "Funds",
      items: [
        "Add money",
        "Withdraw money",
        "Add bank accounts",
        "eMandates",
      ],
    },
    {
      title: "Console",
      items: [
        "Portfolio",
        "Corporate actions",
        "Funds statement",
        "Reports",
        "Profile",
      ],
    },
    {
      title: "Coin",
      items: [
        "Understanding mutual funds and Coin",
        "Coin app",
        "Coin web",
        "Transactions and reports",
        "National Pension Scheme (NPS)",
      ],
    },
  ];

  return (
    <div className="container">
      {/* Hero Section */}
      <div className="row p-5">
        {/* Left Side */}
        <div className="col-8">
          <h1 className="fs-2 mb-4">Support Portal</h1>

          <div className="input-group mb-4">
            <input
              type="text"
              className="form-control p-3"
              placeholder="Eg: how do I activate F&O, why is my order getting rejected ..."
              style={{ fontSize: "1.1em" }}
            />
            <button className="btn btn-primary px-4">Search</button>
          </div>

          <div className="d-flex flex-wrap gap-3">
            {quickLinks.map((link, index) => (
              <a
                key={index}
                href="#"
                className="text-decoration-none"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Right Side */}
        <div className="col-4 text-end">
          <a href="#" className="text-decoration-none d-block mb-3">
            Track tickets
          </a>
          <a href="#" className="text-decoration-none">
            My tickets
          </a>
        </div>
      </div>

      {/* Featured Section */}
      <div className="row px-5 pb-5">
        <div className="col-12">
          <h2 className="fs-3 mb-4">Featured</h2>

          <ol
            className="text-muted"
            style={{ lineHeight: "2", fontSize: "1.1em" }}
          >
            <li>
              Current Takeovers and Delisting – January 2026
            </li>
            <li>
              Latest Intraday Leverages and Square-off Timings
            </li>
          </ol>
        </div>
      </div>

      {/* Help Categories */}
      <div className="row px-5 pb-5">
        {categories.map((category, index) => (
          <div className="col-4 mb-5" key={index}>
            <h3 className="fs-4 mb-3">{category.title}</h3>

            <ul
              className="list-unstyled text-muted"
              style={{ lineHeight: "2", fontSize: "1em" }}
            >
              {category.items.map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="text-decoration-none text-muted"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;

