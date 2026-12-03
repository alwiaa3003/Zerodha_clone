import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";
import { DASHBOARD_URL, GITHUB_URL } from "../../config";

function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imageUrl="media/images/hero.svg"
        productName="Dashboard"
        productDescription="The main app: a watchlist with sample prices, buy and sell windows, and an overview of your virtual funds."
        tryDemo={DASHBOARD_URL}
      />
      <RightSection
        imageUrl="media/images/chart.svg"
        productName="Holdings and positions"
        productDescription="See what you hold, what you paid and how it is doing, with charts of your sample portfolio."
        learnMore={DASHBOARD_URL}
      />
      <LeftSection
        imageUrl="media/images/learn.svg"
        productName="Open source"
        productDescription="Every part of Zerodha Clone is on GitHub, so you can read how it works or run it yourself."
        learnMore={GITHUB_URL}
      />
      <Universe />
    </>
  );
}

export default ProductsPage;
