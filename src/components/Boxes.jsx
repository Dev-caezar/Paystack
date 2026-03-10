import React from "react";
import Boxes1 from "Boxes1";

const boxes = () => {
  const Boxarr = [
    {
      title: "Trusted by 200,000+ businesses",
      description:
        "Thousands of organizations of all sizes trust Paystack to grow their business.",
    },
  ];
  return (
    <div>
      <Boxes1 item={Boxarr} />
    </div>
  );
};

export default boxes;
