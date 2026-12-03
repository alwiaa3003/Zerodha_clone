import React from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_URL, GITHUB_URL } from "../config";

const linkStyle = { textDecoration: "none" };

function Footer() {
  return (
    <div className="container border-top mt-5">
      <div className="row mt-5">
        <div className="col">
          <img src="/media/images/logo.svg" style={{ height: "36px" }} alt="Zerodha Clone" />
          <p className="mt-3">&copy; 2026 Zerodha Clone, a demo project.</p>
        </div>
        <div className="col">
          <p>Try it</p>
          <a href={DASHBOARD_URL} style={linkStyle}>Open the dashboard</a><br />
          <Link to="/signup" style={linkStyle}>Sign up</Link><br />
        </div>
        <div className="col">
          <p>Learn more</p>
          <Link to="/about" style={linkStyle}>About</Link><br />
          <Link to="/products" style={linkStyle}>Products</Link><br />
          <Link to="/pricing" style={linkStyle}>Pricing</Link><br />
          <Link to="/support" style={linkStyle}>Support</Link><br />
        </div>
        <div className="col">
          <p>Code</p>
          <a href={GITHUB_URL} style={linkStyle}>Source on GitHub</a><br />
        </div>
      </div>
      <div className="mt-5 mb-5 text-muted" style={{ fontSize: "14px" }}>
        <p>
          Zerodha Clone is a portfolio project built to practise full-stack development with React, Node.js, Express and
          MongoDB. It is not a stock broker, is not registered with any regulator, and is not affiliated with Zerodha or any
          other company. Prices, holdings and orders are sample data. Nothing on this site is investment advice.
        </p>
      </div>
    </div>
  );
}

export default Footer;
