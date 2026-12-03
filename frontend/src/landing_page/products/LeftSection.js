import React from "react";

function LeftSection({ imageUrl, productName, productDescription, tryDemo, learnMore }) {
  return (
    <div className="container">
      <div className="row">
        <div className="col-8 p-5">
          <img src={imageUrl} alt={productName} style={{ width: "100%" }} />
        </div>
        <div className="col-4 p-5 mt-5">
          <h2 className="text-muted">{productName}</h2>
          <p className="text-muted">{productDescription}</p>
          <div>
            {tryDemo && <a href={tryDemo} style={{ textDecoration: "none" }}>Try Demo →</a>}
            {learnMore && <a href={learnMore} style={{ marginLeft: tryDemo ? "75px" : 0, textDecoration: "none" }}>Learn More →</a>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
