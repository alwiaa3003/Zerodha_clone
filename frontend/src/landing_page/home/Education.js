import React from "react";
import { GITHUB_URL } from "../../config";

function Education() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src="media/images/learn.svg" alt="Learning" style={{ width: "75%" }} />
        </div>
        <div className="col-6">
          <h1 className="fs-2">Learn by building</h1>
          <p>Zerodha Clone was built as a full-stack practice project. Read the code to see how the pages, API and database work together.</p>
          <a href={GITHUB_URL} style={{ textDecoration: "none" }}>View the source</a>
        </div>
      </div>
    </div>
  );
}

export default Education;
