import React from "react";
import swimmingZone from "../../assets/swimming.png";
import classImage from "../../assets/class.png";
import playground from "../../assets/playground.png";

const QZone = () => {
  return (
    <div className="bg-base-200 p-3">
      <h2 className="font-bold mb-5">QZone</h2>
      <div className="space-y-5">
        <img src={swimmingZone} alt="" />
        <img src={classImage} alt="" />
        <img src={playground} alt="" />
      </div>
    </div>
  );
};

export default QZone;
