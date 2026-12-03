import React from "react";

export default function Awards() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-5">
          <img src="media/images/chart.svg" alt="Portfolio charts" style={{ width: "90%" }} />
        </div>
        <div className="col-6 p-5 mt-3">
          <h1>Everything in one dashboard</h1>
          <p className="mb-5">Zerodha Clone brings the main parts of a trading app together so you can see how they fit:</p>
          <div className="row">
            <div className="col-6">
              <ul>
                <li><p>Live watchlist</p></li>
                <li><p>Buy and sell orders</p></li>
                <li><p>Funds overview</p></li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li><p>Holdings with P&amp;L</p></li>
                <li><p>Open positions</p></li>
                <li><p>Portfolio charts</p></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
