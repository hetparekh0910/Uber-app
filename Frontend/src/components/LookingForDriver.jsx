// import React from "react";

// const LookingForDriver = (setConfirmRidePanel) => { 
   
   
//     return (
//         <div className="flex flex-col items-center justify-center h-full w-full ">
//              <h5 onClick={() => setConfirmRidePanel(false)} className="p-2 text-center w-full absolute top-0">
//         <i className="text-3xl ri-arrow-down-wide-fill"></i>
//       </h5>

//             <h2 className="text-2xl font-semibold mb-4">Looking for a Drivers </h2>
//             <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-32 w-32 mb-4"></div>
//             <p className="text-gray-600">We are searching for available drivers nearby...</p>
//         </div>
//     );
// }

// export default LookingForDriver;




// import React,{useEffect} from "react";


// const LookingForDriver = ({ 
//     setConfirmRidePanel, 
//     setVehicleFound, 
//     setWaitingForDriver
//     }) => {
// console.log("Props check:", {
//   setConfirmRidePanel,
//   setVehicleFound,
//   setWaitingForDriver,
// });

//      useEffect(() => {
//         console.log("LookingForDriver mounted");
//     const timer = setTimeout(() => {
//         console.log("Switching to waiting screen");
//       setVehicleFound(false);      // hide this panel
//       setWaitingForDriver(true);   // show waiting screen
//     }, 5000); // 5 seconds

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div className="flex flex-col items-center justify-center h-full w-full">
//       <h5
//         onClick={() => {
//           setConfirmRidePanel(false);
//           setVehicleFound(false);
//           setWaitingForDriver(true);
          
//         }}

//         className="p-2 text-center w-full absolute top-0"
//       >
//         <i className="text-3xl ri-arrow-down-wide-fill"></i>
//       </h5>

//       <h2 className="text-2xl font-semibold mb-4">
//         Looking for Drivers
//       </h2>

//       <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-32 w-32 mb-4"></div>

//       <p className="text-gray-600">
//         We are searching for available drivers nearby...
//       </p>
//     </div>
//   );
// };

// export default LookingForDriver;

import React, { useEffect } from "react";

const LookingForDriver = ({
  setConfirmRidePanel,
  setVehicleFound,
  setWaitingForDriver,
  vehicleFound
}) => {

  useEffect(() => {
    if (!vehicleFound) return;

    const timer = setTimeout(() => {
      console.log("RIDE BOOKED")
      setVehicleFound(false);
      setWaitingForDriver(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [vehicleFound]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full">
      <h5
        onClick={() => {
          setConfirmRidePanel(false);
          setVehicleFound(false);
          setWaitingForDriver(true);
        }}
        className="p-2 text-center w-full absolute top-0"
      >
        <i className="text-3xl ri-arrow-down-wide-fill"></i>
      </h5>

      <h2 className="text-2xl font-semibold mb-4">
        Looking for Drivers
      </h2>

      <div className="loader rounded-full border-8 border-t-8 border-gray-200 h-32 w-32 mb-4"></div>

      <p className="text-gray-600">
        We are searching for available drivers nearby...
      </p>
    </div>
  );
};

export default LookingForDriver;
