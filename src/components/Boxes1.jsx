import React from "react";

const Boxes1 = ({ item }) => {
  console.log("this is box", item);
  return (
    <div>
      <h1>{item?.title}</h1>
    </div>
  );
};

export default Boxes1;
