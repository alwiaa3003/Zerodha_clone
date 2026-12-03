import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">A demo trading platform,<br />built to learn full-stack development.</h1>
      </div>
      <div className="row p-5 mt-5 border-top text-muted fs-6" style={{ lineHeight: "1.8", fontSize: "1.2em" }}>
        <div className="col-6 p-5">
          <p>
            Zerodha Clone started as a practice project: build the main parts of an online trading app from scratch,
            front to back.
            <br /><br />
            It has two React apps. This website introduces the product, and the dashboard is where you watch
            prices, place orders and track holdings and positions.
          </p>
        </div>
        <div className="col-6 p-5">
          <p>
            Behind them is a Node.js and Express API that stores orders, holdings and positions in MongoDB.
            <br /><br />
            Zerodha Clone is not a broker and does not handle real money. All prices and portfolio figures are sample
            data.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
