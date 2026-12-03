import React from "react";
import { DASHBOARD_URL } from "../../config";

function Signup() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">No sign-up needed</h1>
        <p className="text-muted">
          Zerodha Clone is a demo, so there are no real accounts. Open the dashboard to try it with sample data.
        </p>
        <a href={DASHBOARD_URL} className="p-2 btn btn-primary fs-5 mb-5" style={{ width: "20%", margin: "0 auto" }}>Open dashboard</a>
      </div>
    </div>
  );
}

export default Signup;
