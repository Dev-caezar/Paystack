import React from "react";
import "../styles/componeentHolder.css";
import Card from "./Card.jsx";

const MotherComponent = () => {
  const CardArr = [
    {
      id: "f1",
      title: "Delight customers with a seamless payments experience",
      description:
        "Give your customers the gift of modern, frictionless, painless payments. Integrate Quicklab once and let your customers pay you however they want.",
      image:
        "https://assets.paystack.com/assets/img/content/Collect-Payments-for-Multiple-Channels-1.1.gif", // Representative of the phone/hand image
      benefits: [
        "Card",
        "Bank Account",
        "Bank Transfer",
        "USSD",
        "Apple Pay",
        "Visa QR",
        "Mobile Money",
        "POS",
      ],
      layout: "row",
    },
    {
      id: "f2",
      title: "Build custom payments experiences with well-documented APIs",
      description:
        "Developers love our thorough, well-documented APIs that let you build everything from simple weekend projects, to complex financial products serving hundreds of thousands of customers.",
      image:
        "https://assets.paystack.com/assets/img/content/_800x714_crop_center-center_82_line/Robust-Suite-of-APIs-Opt.png", // Representative of the building blocks/API image
      features: [
        "Collect one-time and recurring payments from your app or website",
        "Make instant transfers",
        "Retrieve all your transaction and customer data",
        "Verify the identity of customers",
      ],
      layout: "row-reverse",
    },
    {
      id: "f3",
      title:
        "Protect yourself and your customers with advanced fraud detection",
      description:
        "Quicklab’s combination of automated and manual fraud systems protect you from fraudulent transactions and associated chargeback claims.",
      image:
        "https://assets.paystack.com/%20assets/img/testimonial-authors/_200x200_crop_center-center_line/otto-williams.jpeg", // Representative of the radar/security image
      extraInfo: [
        "Detailed reporting for accounting, reconciliation, and audits",
        "Understand your customers' purchase patterns and do easy reconciliations with a robust data Dashboard and easy exports.",
      ],
      layout: "row",
    },
  ];
  return (
    <div className="mother_body">
      <div className="mother_wrapper">
        <h2>Simple, easy payments</h2>
        <h4>Building a business is hard. Getting paid shouldn't be.</h4>
        {CardArr?.map((item) => (
          <Card key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
};

export default MotherComponent;
