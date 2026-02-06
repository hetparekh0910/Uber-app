// import React, { useRef, useState } from "react";
// import CustomerAppImage from "../assets/Customer-App.png";
// import CaptainDetails from "../components/captainDetails";
// import RidePopUp from "../components/RidePopUp";
// import gsap from "gsap";
// import { useGSAP } from '@gsap/react';

// const CaptainHome = () => {

//   const [ridePopupPanel, setridePopupPanel]= useState(false);
//   const ridePopPanelRef = useRef(null);


//  useGSAP(function()  {
//   if (ridePopupPanel) {
//     gsap.to(ridePopPanelRef.current, {
//       transform: "translateY(0%)",
//     });
//   } else {
//     gsap.to(ridePopPanelRef.current, {
//       transform: "translateY(100%)",
//     });
//   }
// }, [ridePopupPanel]);



//   return (
//     <div className="min-h-screen bg-white ">

//       <header className="relative">
//         <img className="w-20 ml-5 absolute top-5" src="https://imgs.search.brave.com/a3HhyUCuGDOeKnTVSdlbMbnT5m5HrO_r5pL2cEfYE8c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvdWJl/ci1sb2dvLnBuZw" alt="logo" />


//         <div className="h-full">
//           <img
//             className="h-full w-full object-cover"
//             src={CustomerAppImage}
//             alt="Customer App"
//           />
//         </div>
//       </header>

     


//       <section className="p-4 border-t">
//             <CaptainDetails />
//       </section>
    
//   <div ref={ridePopPanelRef} className="fixed  w-full z-10 bottom-0 translate-y-full bg-white px-3 py-8 pt-12">
//     <RidePopUp  setridePopupPanel={setridePopupPanel}/>
//    </div>

//     </div>
//   );
// };

// export default CaptainHome;

import React, { useRef, useState } from "react";
import CustomerAppImage from "../assets/Customer-App.png";
import CaptainDetails from "../components/captainDetails";
import RidePopUp from "../components/RidePopUp";
import ConfirmRidePopUp from "../components/ConfirmRidePopUp";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const CaptainHome = () => {

  const [ridePopupPanel, setridePopupPanel] = useState(false);
  const [confirmRidePopupPanel, setconfirmRidePopupPanel]= useState(false);
  const ridePopPanelRef = useRef(null);
  const confirmRidePopupPanelRef = useRef(null);

  useGSAP(() => {
    if (!ridePopPanelRef.current) return;

    gsap.to(ridePopPanelRef.current, {
      y: ridePopupPanel ? 0 : "100%",
    });
  }, [ridePopupPanel]);

   useGSAP(function()  {
  if (confirmRidePopupPanel) {
    gsap.to(confirmRidePopupPanelRef .current, {
      transform: "translateY(0%)",
    });
  } else {
    gsap.to(confirmRidePopupPanelRef .current, {
      transform: "translateY(100%)",
    });
  }
}, [confirmRidePopupPanel]);

  return (
    <div className="min-h-screen bg-white">

      <header className="relative">
        <img
          className="w-20 ml-5 absolute top-5"
          src="https://imgs.search.brave.com/a3HhyUCuGDOeKnTVSdlbMbnT5m5HrO_r5pL2cEfYE8c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvdWJl/ci1sb2dvLnBuZw"
          alt="logo"/>

        <div className="h-full">
          <img
            className="h-full w-full object-cover"
            src={CustomerAppImage}
            alt="Customer App"/>
        </div>
      </header>

      <section className="p-4 border-t">
        <CaptainDetails />
      </section>

      <button
        onClick={() => setridePopupPanel(true)}
        className="ml-70 bottom-24 right-5 bg-black text-white px-4 py-2 rounded z-20"
      >
        Show Ride
      </button>

      <div
        ref={ridePopPanelRef}
        className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-8 pt-12">
        <RidePopUp  setridePopupPanel={setridePopupPanel}  setconfirmRidePopupPanel={setconfirmRidePopupPanel} />
      </div>
      <div ref={confirmRidePopupPanelRef} className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-8 pt-12">
        <ConfirmRidePopUp setconfirmRidePopupPanel={setconfirmRidePopupPanel} setridePopupPanel={setridePopupPanel} />

      </div>

    </div>
  );
};

export default CaptainHome;
