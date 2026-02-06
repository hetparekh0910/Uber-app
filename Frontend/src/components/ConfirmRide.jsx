
// import CarImage from "../assets/confirmcar.png";
// import bikeImage from "../assets/bike.png";
// import autoImage from "../assets/auto.png";

// const ConfirmRide= ()=>{
//     return(
//     <div>
//         <h5 onClick={()=>{props.setVehiclePanel(false)}} className="p-2 text-center w-full absolute top-0 "><i className="text-3xl ri-arrow-down-wide-fill"></i></h5>
//         <h3 className="text-2xl font-semibold"> Confirm your Ride </h3>
//         <div className="flex  gap-2 flex-col items-center justify-between">
//          <img className="h-44" src={CarImage} alt="" /> 
//          <div className="w-full mt-5 ">
//             <div className="flex items-center gap-4 mb-4 border-gray-300 border-b-1">
//                 <i className=" text-lg ri-map-pin-line"></i>
//             <div>
//                  <h3 className="text-lg font-medium ">562/1A</h3>
//                 <p className="text-medium mt-1 text-gray-500 ">Shantaram Talao, Malad</p>
//             </div>
//             </div>
//                <div className="flex items-center gap-4 mb-4 border-gray-300 border-b-1">
//                 <i className=" text-lg ri-map-pin-line"></i>
//             <div>
//                  <h3 className="text-lg font-medium ">562/1A</h3>
//                 <p className="text-medium mt-1 text-gray-500 ">Shantaram Talao, Malad</p>
//             </div>
//             </div>
//             <div className="flex items-center gap-4 mb-4 border-gray-300 border-b-1">
//                    <i className=" text-lg ri-wallet-line"></i>
//             <div>
//                  <h3 className="text-medium font-medium  ">$193.20</h3>
//                 <p className="text-lg mt-1 text-gray-500 ">Cash</p>
//             </div>
//             </div>
//          </div>
//          <button className="w-full mt-2 bg-green-600 text-white font-semibold rounded-sm">Book Ride</button>
//          </div>
//          </div>
//     )};
    
// export default ConfirmRide;
//                   <div className="flex  gap-2 flex-col items-center justify-between">
//           <img className="h-44" src={bikeImage} alt="" /> 
//           <div className="w-full mt-5 ">
//              <div className="flex items-center gap-4 mb-4 border-gray-300 border-b-1">
//                  <i className=" text-lg ri-map-pin-line"></i>
//              <div>
//                  <h3 className="text-lg font-medium ">562/1A</h3>
//                  <p className="text-medium mt-1 text-gray-500 ">Shantaram Talao, Malad</p>
//              </div>
//              </div>
//                <div className="flex items-center gap-4 mb-4 border-gray-300 border-b-1">
//                 <i className=" text-lg ri-map-pin-line"></i>
//              <div>
//                   <h3 className="text-lg font-medium ">562/1A</h3>
//                  <p className="text-medium mt-1 text-gray-500 ">Shantaram Talao, Malad</p>
//             </div>
//              </div>
//              <div className="flex items-center gap-4 mb-4 border-gray-300 border-b-1">
//                     <i className=" text-lg ri-wallet-line"></i>
//              <div>
//                   <h3 className="text-medium font-medium  ">$193.20</h3>
//                  <p className="text-lg mt-1 text-gray-500 ">Cash</p>
//              </div>
//              </div>
//           </div>
//           <button className="w-full mt-2 bg-green-600 text-white font-semibold rounded-sm">Book Ride</button>
//           </div>
//                   <div className="flex  gap-2 flex-col items-center justify-between">
//           <img className="h-44" src={autoImage} alt="" /> 
//           <div className="w-full mt-5 ">
//              <div className="flex items-center gap-4 mb-4 border-gray-300 border-b-1">
//                  <i className=" text-lg ri-map-pin-line"></i>
//              <div>
//                   <h3 className="text-lg font-medium ">562/1A</h3>
//                  <p className="text-medium mt-1 text-gray-500 ">Shantaram Talao, Malad</p>
//              </div>
//              </div>
//                 <div className="flex items-center gap-4 mb-4 border-gray-300 border-b-1">
//                  <i className=" text-lg ri-map-pin-line"></i>
//              <div>
//                   <h3 className="text-lg font-medium ">562/1A</h3>
//                 <p className="text-medium mt-1 text-gray-500 ">Shantaram Talao, Malad</p>
//            </div>
//              </div>
//              <div className="flex items-center gap-4 mb-4 border-gray-300 border-b-1">
//                     <i className=" text-lg ri-wallet-line"></i>
//              <div>
//                   <h3 className="text-medium font-medium  ">$193.20</h3>
//                  <p className="text-lg mt-1 text-gray-500 ">Cash</p>
//              </div>
//              </div>
//           </div>
//           <button className="w-full mt-2 bg-green-600 text-white font-semibold rounded-sm">Book Ride</button>
//           </div>


// NEW APPOACH
import React from "react";
import carImage from "../assets/image-removebg-preview.png";
import bikeImage from "../assets/bike.png";
import autoImage from "../assets/auto.png";

const ConfirmRide = ({ selectedVehicle,setVehicleFound, setConfirmRidePanel },props) => {
  // Vehicle data with price, label, and image
  const vehicleData = {
    car: { price: "$193.20", image: carImage },
    bike: { price: "$130.17", image: bikeImage },
    auto: { price: "$160.90", image: autoImage }
  };

  const currentVehicle = vehicleData[selectedVehicle]; // get data for selected vehicle

  return (
    <div>
      <h5 onClick={()=>{setConfirmRidePanel(false)}} className="p-2 text-center w-full absolute top-0">
        <i className="text-3xl ri-arrow-down-wide-fill"></i>
      </h5>

      <h3 className="text-2xl font-semibold">Confirm your Ride</h3>
      {currentVehicle && (
        <p className="text-gray-500 text-sm">{currentVehicle.label}</p>
      )}

      <div className="flex gap-2 flex-col items-center justify-between">

        {currentVehicle && (
          <img className="h-44" src={currentVehicle.image} alt={selectedVehicle} />
        )}

        <div className="w-full mt-5">
          <div className="flex items-center gap-4 mb-4 border-b">
            <i className="text-lg ri-map-pin-line"></i>
            <div>
              <h3 className="text-lg font-medium">562/1A</h3>
              <p className="text-gray-500 mt-1">Shantaram Talao, Malad</p>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-4 border-b">
            <i className="text-lg ri-map-pin-line"></i>
            <div>
              <h3 className="text-lg font-medium">562/1A</h3>
              <p className="text-gray-500 mt-1">Shantaram Talao, Malad</p>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-4 border-b">
            <i className="text-lg ri-wallet-line"></i>
            <div>
              <h3 className="text-medium font-medium">
                {currentVehicle ? currentVehicle.price : "-"}
              </h3>
              <p className="text-lg mt-1 text-gray-500">Cash</p>
            </div>
          </div>
        </div>

        <button onClick={()=>{setVehicleFound(true)}} className="w-full mt-2 bg-green-600 text-white font-semibold rounded-sm">
          Book Ride
        </button>
      </div>
    </div>
  );
};

export default ConfirmRide;

