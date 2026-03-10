import React from "react";
import Header from "./Header";
import Banner from "./Banner";
import Hero from "./Hero";
import MotherComponent from "./MotherComponent";

const Paystack = () => {
  return (
    <div className="main_body">
      <Banner />
      <Header />
      <Hero />
      {/* <MotherComponent /> */}
    </div>
  );
};

export default Paystack;
