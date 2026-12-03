import React from "react";

function Brokerage() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-top">
        <div className="col-12 p-4">
          <h3 className="fs-5 text-center">About these charges</h3>
          <ul style={{ lineHeight: "2.5", fontSize: "16px" }} className="text-muted">
            <li>All amounts are virtual and only exist inside the demo.</li>
            <li>No real orders are sent to any exchange.</li>
            <li>Prices in the watchlist are sample data, not live market prices.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
