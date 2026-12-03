import React from "react";
import { DASHBOARD_URL } from "../config";

function OpenAccount() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">Try the Zerodha Clone demo</h1>
        <p>Explore the trading dashboard with sample holdings and virtual money. No sign-up needed.</p>
        <a href={DASHBOARD_URL} className="p-2 btn btn-primary fs-5 mb-5" style={{ width: "20%", margin: "0 auto" }}>Open dashboard</a>
      </div>
    </div>
  );
}

export default OpenAccount;
