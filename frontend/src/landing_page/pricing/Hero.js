import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 text-center">
        <h2>Charges</h2>
        <p className="text-muted mt-3 fs-5">Zerodha Clone is free. These are sample charges, applied to virtual money only.</p>
      </div>
      <div className="row mt-5 p-5 text-center">
        <div className="col-4 p-4">
          <h1 className="display-4" style={{ color: "#0f766e" }}>₹0</h1>
          <h1 className="fs-3">Free delivery trades</h1>
          <p className="text-muted">Buying and holding stocks in the demo has no brokerage.</p>
        </div>
        <div className="col-4 p-4">
          <h1 className="display-4" style={{ color: "#0f766e" }}>₹20</h1>
          <h1 className="fs-3">Intraday trades</h1>
          <p className="text-muted">A flat sample fee per executed intraday order, to show how charges add up.</p>
        </div>
        <div className="col-4 p-4">
          <h1 className="display-4" style={{ color: "#0f766e" }}>₹0</h1>
          <h1 className="fs-3">No account fees</h1>
          <p className="text-muted">No sign-up, no maintenance charges and nothing to pay.</p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
