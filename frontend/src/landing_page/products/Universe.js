import React from "react";
import { DASHBOARD_URL } from "../../config";

const stack = [
  { name: "React", text: "Both the website and the dashboard are React apps, with React Router for pages." },
  { name: "Node.js + Express", text: "A small REST API serves holdings and positions and saves new orders." },
  { name: "MongoDB", text: "Orders, holdings and positions are stored with Mongoose models." },
  { name: "Chart.js", text: "Draws the holdings bar chart and the portfolio doughnut chart." },
  { name: "Material UI", text: "Icons and tooltips in the dashboard watchlist." },
  { name: "Bootstrap", text: "Layout and styles for this website." },
];

function Universe() {
  return (
    <div className="container">
      <div className="row text-center">
        <h1>Built with</h1>
        <p>The tools behind Zerodha Clone</p>
        {stack.map((item) => (
          <div className="col-4 p-3 mt-5" key={item.name}>
            <h3 className="fs-4">{item.name}</h3>
            <p className="text-small text-muted mt-3">{item.text}</p>
          </div>
        ))}
        <a href={DASHBOARD_URL} className="p-2 btn btn-primary fs-5 mb-5 mt-5" style={{ width: "20%", margin: "0 auto" }}>Try the demo</a>
      </div>
    </div>
  );
}

export default Universe;
