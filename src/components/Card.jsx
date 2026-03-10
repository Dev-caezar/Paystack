import React from "react";
import "../styles/componeentHolder.css";

const Card = ({ data }) => {
  const features = data?.benefits || data?.features || data?.extraInfo;
  console.log(features);
  return (
    <div className="card_body" style={{ flexDirection: data.layout }}>
      <div className="card_left">
        <img src={data?.image} alt="" />
      </div>
      <div className="card_right">
        <h2>{data?.title}</h2>
        <h4>{data?.description}</h4>
        {features.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
    </div>
  );
};

export default Card;
