import React from "react";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  return (
    <>
      <div style={{ backgroundColor: "#fef3c7", fontSize: "13px", textAlign: "center", padding: "6px 12px" }}>
        Zerodha Clone is a demo project, not affiliated with Zerodha: sample prices, virtual money, no real trades.
      </div>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;