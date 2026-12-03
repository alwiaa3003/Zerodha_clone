import React from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_URL } from "../../config";

function Stats() {
  return (
    <div className="container p-3">
      <div className="row p-5">
        <div className="col-6 p-5">
          <h1 className="fs-2">Built to learn from</h1>
          <h2 className="fs-4">Safe to experiment</h2>
          <p className="text-muted">Every rupee is virtual, so you can place orders and watch your portfolio change without any risk.</p>

          <h2 className="fs-4">No spam or gimmicks</h2>
          <p className="text-muted">No ads, no push notifications and no tracking. Just the app.</p>

          <h2 className="fs-4">Open source</h2>
          <p className="text-muted">The full code, from the React pages to the Express API and MongoDB models, is on GitHub.</p>

          <h2 className="fs-4">Simple by design</h2>
          <p className="text-muted">A small set of screens that show how a trading platform is put together.</p>
        </div>
        <div className="col-6 p-5">
          <img src="media/images/hero.svg" alt="Zerodha Clone dashboard" style={{ width: "100%" }} />
          <div className="text-center">
            <Link to="/products" className="mx-5" style={{ textDecoration: "none" }}>Explore the product</Link>
            <a href={DASHBOARD_URL} style={{ textDecoration: "none" }}>Try the demo</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
