import React from "react";

function leftImage() {
  const products = [
    {
      image: "media/kite.png",
      title: "Kite",
      description:
        "Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices.",
      links: ["Try demo", "Learn more"],
    },
    {
      image: "media/console.png",
      title: "Console",
      description:
        "The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations.",
      links: ["Learn more"],
    },
    {
      image: "media/coin.png",
      title: "Coin",
      description:
        "Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices.",
      links: ["Coin"],
    },
    {
      image: "media/kiteconnect.png",
      title: "Kite Connect API",
      description:
        "Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase.",
      links: ["Kite Connect"],
    },
    {
      image: "media/varsity.png",
      title: "Varsity mobile",
      description:
        "An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.",
      links: [],
    },
  ];

  const ecosystem = [
    {
      image: "media/zerodhafundhouse.png",
      description:
        "Our asset management venture that is creating simple and transparent index funds to help you save for your goals.",
    },
    {
      image: "media/streakLogo.png",
      description:
        "Systematic trading platform that allows you to create and backtest strategies without coding.",
    },
    {
      image: "media/sensibullLogo.svg",
      description:
        "Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.",
    },
    {
      image: "media/smallcaseLogo.png",
      description:
        "Thematic investing platform that helps you invest in diversified baskets of stocks or ETFs.",
    },
    {
      image: "media/goldenpiLogo.png",
      description:
        "Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.",
    },
    {
      image: "media/dittoLogo.png",
      description:
        "Personalized advice on life and health insurance. No spam and no mis-selling.",
      extra: "Sign up for free",
    },
  ];

  return (
    <div className="container">
      {/* Hero Section */}
      <div className="row text-center p-5">
        <h1 className="fs-1">Zerodha Products</h1>
        <p className="text-muted fs-4">
          Sleek, modern, and intuitive trading platforms
        </p>
        <p>
          <a href="#" style={{ textDecoration: "none" }}>
            Check out our investment offerings →
          </a>
        </p>
      </div>

      {/* Products Section */}
      <div className="row">
        {products.map((product, index) => (
          <div className="col-6 p-5" key={index}>
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid mb-4"
            />

            <h2 className="mb-3">{product.title}</h2>

            <p
              className="text-muted"
              style={{ lineHeight: "1.8", fontSize: "1.1em" }}
            >
              {product.description}
            </p>

            {product.links.length > 0 && (
              <p>
                {product.links.map((link, i) => (
                  <span key={i}>
                    <a href="#" style={{ textDecoration: "none" }}>
                      {link}
                    </a>
                    {i !== product.links.length - 1 && "  |  "}
                  </span>
                ))}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Technology Blog */}
      <div className="row text-center my-5">
        <p className="text-muted fs-5">
          Want to know more about our technology stack?{" "}
          <a href="#" style={{ textDecoration: "none" }}>
            Check out the Zerodha.tech blog.
          </a>
        </p>
      </div>

      {/* Universe Section */}
      <div className="row text-center p-5">
        <h1 className="fs-1">The Zerodha Universe</h1>
        <p className="text-muted fs-4">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      {/* Ecosystem Grid */}
      <div className="row text-center">
        {ecosystem.map((item, index) => (
          <div className="col-4 p-4" key={index}>
            <img
              src={item.image}
              alt="partner"
              className="img-fluid mb-4"
              style={{ maxHeight: "60px" }}
            />

            <p
              className="text-muted"
              style={{ lineHeight: "1.8", fontSize: "0.95em" }}
            >
              {item.description}
            </p>

            {item.extra && (
              <p>
                <a href="#" style={{ textDecoration: "none" }}>
                  {item.extra}
                </a>
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default leftImage;