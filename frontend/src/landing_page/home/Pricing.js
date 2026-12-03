import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <div className="container mb-5">
      <div className="row">
        <div className="col-4">
          <h1 className="mb-3 fs-2">Free to use</h1>
          <p>Zerodha Clone is a demo, so nothing costs anything. The charges shown are sample figures to make the app feel realistic.</p>
          <Link to="/pricing" style={{ textDecoration: "none" }}>See pricing</Link>
        </div>
        <div className="col-2"></div>
        <div className="col-6">
          <div className="row text-center">
            <div className="col p-3 border">
              <h1 className="mb-3">₹0</h1>
              <p>To try the demo</p>
            </div>
            <div className="col p-3 border">
              <h1 className="mb-3">₹10,00,000</h1>
              <p>Virtual money to practise with</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
