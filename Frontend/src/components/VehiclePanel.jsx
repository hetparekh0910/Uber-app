// import React from "react";
// import autoImage from "../assets/auto.png";
// import bikeImage from "../assets/bike.png";
// import carImage from "../assets/image-removebg-preview.png";

// const VehiclePanel= (props)=>{
//     return(
//     <div>
//     <h5 onClick={()=>{props.setVehiclePanel(false)}} className="p-2 text-center w-full absolute top-0 "><i className=" text-3xl ri-arrow-down-wide-fill"></i></h5>
//     <h3 className="text-2xl font-semibold"> Choose a Ride</h3>
//       <div onClick={()=>{props.setConfirmRidePanel(true)}} className="w-full p-2 border-2 mb-2 border-gray-100  active:border-black rounded-lg flex items-center   justify-between">
//       <img className="h-12" src={carImage} alt="" />
//       <div className=" w-1/2">
//          <h4 className="font-medium text-sm">Uber GO <span><i className="ri-user-3-line"></i>4</span></h4>
//          <h5 className="font-medium text-sm">Your ride is 2 mins away </h5>
//          <p className="font-normal text-xs text-gray-600k ">Affordable Rides,Comfortable</p>
//          </div>
//          <h2 className="text-xl font-semibold">$193.20</h2>
//       </div>
//       <div onClick={()=>{props.setConfirmRidePanel(true)}} className="w-full p-2 border-2 mb-2 border-gray-100  active:border-black rounded-lg flex items-center   justify-between">
//       <img className="h-12" src={bikeImage} alt="" />
//       <div className=" w-1/2">
//          <h4 className="font-medium text-sm">Moto <span><i className="ri-user-3-line"></i>1</span></h4>
//          <h5 className="font-medium text-sm">Your ride is 4  mins away </h5>
//          <p className="font-normal text-xs text-gray-600k ">Affordable MotorCycle Rides</p>
//          </div>
//          <h2 className="text-xl font-semibold">$130.17</h2>
//       </div>
//       <div onClick={()=>{props.setConfirmRidePanel(true)}} className="w-full p-2 border-2 mb-2 border-gray-100   active:border-black rounded-lg flex items-center   justify-between">
//       <img className="h-12 pl-2" src={autoImage} alt="" />
//       <div className=" w-1/2">
//          <h4 className="font-medium text-sm">Auto <span><i className="ri-user-3-line"></i>3</span></h4>
//          <h5 className="font-medium text-sm">Your ride is 3  mins away </h5>
//          <p className="font-normal text-xs text-gray-600k ">Comfy Auto Rides</p>
//          </div>
//          <h2 className="text-xl font-semibold">$160.90</h2>
//       </div>
//     </div>
//     )};
    
// export default VehiclePanel;
import React from "react";
import autoImage from "../assets/auto.png";
import bikeImage from "../assets/bike.png";
import carImage from "../assets/image-removebg-preview.png";

const VehiclePanel = ({
  setConfirmRidePanel,
  setVehiclePanel,
  setSelectedVehicle
}) => {
  return (
    <div>
      <h5 onClick={() => setVehiclePanel(false)} className="p-2 text-center w-full absolute top-0">
        <i className="text-3xl ri-arrow-down-wide-fill"></i>
      </h5>

      <h3 className="text-2xl font-semibold"> Choose a Ride</h3>

      {/* CAR */}
      <div
        onClick={() => {
          setSelectedVehicle("car");
          setVehiclePanel(false);
          setConfirmRidePanel(true);
        }}
        className="w-full p-2 border-2 mb-2 border-gray-100 active:border-black rounded-lg flex items-center justify-between"
      >
        <img className="h-12" src={carImage} alt="" />
        <div className="w-1/2">
          <h4 className="font-medium text-sm">Uber GO <span><i className="ri-user-3-line"></i>4</span></h4>
          <h5 className="font-medium text-sm">Your ride is 2 mins away</h5>
          <p className="font-normal text-xs text-gray-600">Affordable Rides, Comfortable</p>
        </div>
        <h2 className="text-xl font-semibold">$193.20</h2>
      </div>

      {/* BIKE */}
      <div
        onClick={() => {
          setSelectedVehicle("bike");
          setVehiclePanel(false);
          setConfirmRidePanel(true);
        }}
        className="w-full p-2 border-2 mb-2 border-gray-100 active:border-black rounded-lg flex items-center justify-between"
      >
        <img className="h-12" src={bikeImage} alt="" />
        <div className="w-1/2">
          <h4 className="font-medium text-sm">Moto <span><i className="ri-user-3-line"></i>1</span></h4>
          <h5 className="font-medium text-sm">Your ride is 4 mins away</h5>
          <p className="font-normal text-xs text-gray-600">Affordable MotorCycle Rides</p>
        </div>
        <h2 className="text-xl font-semibold">$130.17</h2>
      </div>

      {/* AUTO */}
      <div
        onClick={() => {
          setSelectedVehicle("auto");
          setVehiclePanel(false);
          setConfirmRidePanel(true);
        }}
        className="w-full p-2 border-2 mb-2 border-gray-100 active:border-black rounded-lg flex items-center justify-between"
      >
        <img className="h-12 pl-2" src={autoImage} alt="" />
        <div className="w-1/2">
          <h4 className="font-medium text-sm">Auto <span><i className="ri-user-3-line"></i>3</span></h4>
          <h5 className="font-medium text-sm">Your ride is 3 mins away</h5>
          <p className="font-normal text-xs text-gray-600">Comfy Auto Rides</p>
        </div>
        <h2 className="text-xl font-semibold">$160.90</h2>
      </div>
    </div>
  );
};

export default VehiclePanel;
