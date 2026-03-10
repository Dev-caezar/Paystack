import React from "react";
import "../styles/hero.css";
import Button from "./Button";
import dominos from "../assets/dominos.png";
import mtn from "../assets/mtn.png";
import bolt from "../assets/bolt.png";
import unknown from "../assets/unknown.png";

const Hero = () => {
  return (
    <div className="hero_body">
      <div className="hero_wrapper">
        <div className="hero_section1">
          <h2>Modern online and offline Payments for Africa</h2>
          <h4>
            Paystack helps businesses in Africa get paid by anyone, anywhere in
            the world
          </h4>
          <div className="last_part">
            <Button />
            <span>Or contact sales</span>
          </div>
        </div>
        <div className="hero_section2">
          <div className="left">
            <h4>Trusted by over 200,000 businesses</h4>
            <div className="image_holder">
              <div className="hero_img">
                <img src={dominos} alt="" />
              </div>
              <div className="hero_img">
                <img src={mtn} alt="" />
              </div>
              <div className="hero_img">
                <img src={bolt} alt="" />
              </div>
              <div className="hero_img">
                <img src={unknown} alt="" />
              </div>
            </div>
          </div>
          <div className="right">
            <h4>Watch MTN Chief Transformation Officer, Olubayo</h4>
            <h4>Adekanmbi, discuss working with Paystack</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
