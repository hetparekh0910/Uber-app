// import React from "react";

// const WaitingForDriver = () => {
//     return (
//         <div className="flex flex-col items-center justify-center h-full">
//             <h2 className="text-2xl font-semibold mb-4">Waiting for Driver to Accept Your Ride</h2>
//             <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-32 w-32 mb-4"></div>
//             <p className="text-gray-600">Please wait while we find a driver for you...</p>
//         </div>
//     );
// };

// export default WaitingForDriver;





import React from "react";
import carImage from "../assets/image-removebg-preview.png";
import "remixicon/fonts/remixicon.css";
import altoImage from "../assets/alto.png"

const WaitingForDriver = ({setConfirmRidePanel,
  setVehicleFound,
  setWaitingForDriver,
}) => {
  return (
    <div className="w-full h-full bg-white px-4 pt-3 pb-6">
    <h5 onClick={()=>{setWaitingForDriver(false)}} className="mt-2 text-center w-full absolute top-0"><i className="text-3xl ri-arrow-down-wide-fill"></i></h5>
      {/* Title */}
      <h3 className="text-xl font-semibold mb-4">
        Your ride is confirmed
      </h3>

      {/* Driver & Vehicle Card */}
      <div className="flex items-center justify-between border rounded-xl p-4 mb-5">
        <div>
          <p className="text-sm text-gray-500">Driver</p>
          <h4 className="text-lg font-semibold">Suresh</h4>

          <p className="text-sm text-gray-500 mt-1">Vehicle</p>
          <p className="font-medium">Chery Red Alto</p>

          <p className="text-sm text-gray-500 mt-1">Plate Number</p>
          <p className="font-medium">DL 1C AB 3630</p>
        </div>

        <img src={altoImage} alt="alto" className="h-16 w-24 object-cover rounded-lg" />
      </div>

      {/* Pickup Location */}
      <div className="flex gap-3 mb-4">
        <i className="ri-map-pin-2-fill text-lg text-black mt-1"></i>
        <div>
          <p className="font-medium leading-tight">
            Gate No. 2, Pride Plaza Hotel
          </p>
          <p className="text-sm text-gray-500">
            Terminal 1, IGI Airport
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t my-4"></div>

      {/* Fare */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-gray-600">Total Fare</p>
        <p className="text-lg font-semibold">₹190.20</p>
      </div>

      {/* Payment Method */}
      <div className="flex items-center gap-2">
        <i className="ri-money-rupee-circle-fill text-xl"></i>
        <p className="font-medium">Cash</p>
      </div>

    </div>
  );
};

export default WaitingForDriver;
