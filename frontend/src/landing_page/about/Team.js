import React from "react";
import { GITHUB_PROFILE_URL } from "../../config";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center mt-5">Built by</h1>
      </div>
      <div className="row p-3 text-muted fs-6" style={{ lineHeight: "1.8", fontSize: "1.2em" }}>
        <div className="col-6 p-5 text-center">
          <div
            className="d-flex align-items-center justify-content-center mx-auto"
            style={{ width: "160px", height: "160px", borderRadius: "100%", backgroundColor: "#ccfbf1", color: "#0f766e", fontSize: "56px", fontWeight: 700 }}
          >
            A
          </div>
          <h4 className="mt-5">alwiaa3003</h4>
          <h6>Developer</h6>
        </div>
        <div className="col-6 p-5">
          I built Zerodha Clone to practise React, Node.js, Express and MongoDB by recreating the kind of screens a
          trading app needs.
          <br /><br />
          See more of my projects on <a href={GITHUB_PROFILE_URL} style={{ textDecoration: "none" }}>GitHub</a>.
        </div>
      </div>
    </div>
  );
}

export default Team;
