import React from "react";
import { DASHBOARD_URL } from "../../config";

function Hero() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <img src="media/images/hero.svg" alt="Hero Image" className="mb-5" />
        <h1 className="mt-5">Practise investing, risk-free</h1>
        <p>A demo trading platform: watchlists, orders, holdings and positions, all with virtual money.</p>
        <a href={DASHBOARD_URL} className="p-2 btn btn-primary fs-5 mb-5" style={{ width: "20%", margin: "0 auto" }}>Try the demo</a>
      </div>
    </div>
  );
}

export default Hero;
