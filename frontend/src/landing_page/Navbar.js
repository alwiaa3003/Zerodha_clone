import React from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_URL } from "../config";

function Navbar() {
  return (
    <>
      <div className="text-center py-2 px-3" style={{ backgroundColor: "#fef3c7", fontSize: "14px" }}>
        Zerodha Clone is a demo project for learning. It is not Zerodha and is not affiliated with Zerodha: no real money, accounts or trades.
      </div>
      <nav className="navbar navbar-expand-lg border-bottom" style={{ backgroundColor: "#fff" }}>
        <div className="container p-2">
          <Link className="navbar-brand" to="/">
            <img src="/media/images/logo.svg" style={{ height: "36px" }} alt="Zerodha Clone" />
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
            <ul className="navbar-nav mb-2 mb-lg-0">
              <li className="nav-item"><a className="nav-link active" href={DASHBOARD_URL}>Dashboard</a></li>
              <li className="nav-item"><Link className="nav-link active" to="/about">About</Link></li>
              <li className="nav-item"><Link className="nav-link active" to="/products">Product</Link></li>
              <li className="nav-item"><Link className="nav-link active" to="/pricing">Pricing</Link></li>
              <li className="nav-item"><Link className="nav-link active" to="/support">Support</Link></li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
