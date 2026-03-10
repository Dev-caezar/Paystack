import React from "react";
import logo from "../assets/paystack.svg";
import { MdMenu } from "react-icons/md";
import Button from "./Button";

const Header = () => {
  return (
    <div className="header_body">
      <div className="header_wrapper">
        <div className="sections">
          <div className="logo_holder">
            <img src={logo} alt="Paystack Logo" />
          </div>
          <h4>Why Paystack</h4>
          <h4>Customers</h4>
          <h4>Pricing</h4>
          <h4>Learn</h4>
        </div>
        <div className="sections1">
          <h4>Developers</h4>
          <h4>Support</h4>
          <h4>Login</h4>
          <Button />
        </div>
        <div className="mobile_container">
          <div className="logo_holder">
            <img src={logo} alt="Paystack Logo" />
          </div>
          <MdMenu size={24} />
        </div>
      </div>
    </div>
  );
};

export default Header;
