import React from "react";
import CustomerAppImage from "../assets/Customer-App.png";
import driverImage from "../assets/driver-profile.png";
import { Link } from "react-router-dom";
import FinishRide from "../components/FinishRide";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";


const CaptainRiding=(props)=>{
     const [FinishRidePanel, setFinishRidePanel]= useState(false);
    const FinishRidePanelRef = useRef(null);

   useGSAP(function()  {
  if (FinishRidePanel) {
    gsap.to(FinishRidePanelRef.current, {
      transform: "translateY(0%)",
    });
  } else {
    gsap.to(FinishRidePanelRef.current, {
      transform: "translateY(100%)",
    });
  }
}, [FinishRidePanel]);
    return (
        <div className="h-screen relative bg-gray-900">
            {/* Map Section */}
            <div className="h-[60%] w-full">
                <img src={CustomerAppImage} alt="Map" className="w-full h-full object-cover" />
            </div>

            {/* Header */}
            <div className="fixed top-0 left-0 right-0 px-6 py-4 flex items-center justify-between bg-white bg-opacity-90 backdrop-blur z-50">
                <img
                    className="w-16"
                    src="https://imgs.search.brave.com/a3HhyUCuGDOeKnTVSdlbMbnT5m5HrO_r5pL2cEfYE8c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvdWJl/ci1sb2dvLnBuZw"
                    alt="logo"
                />
                <Link to="/captain-home" className="h-10 w-10 bg-black text-white flex items-center justify-center rounded-full hover:bg-gray-800 transition">
                    <i className="ri-logout-box-r-line text-lg"></i>
                </Link>
            </div>

            {/* Driver Info & Bottom Panel */}
            <div className="h-[40%] bg-white flex flex-col">
                {/* Driver Card */}
                <div className="flex items-center gap-4 px-6 py-4 border-b border-gray-200">
                    <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                        <img src={driverImage} alt="Driver" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900">Crazy Gooner</h4>
                    </div>
                </div>

                {/* Ride Details */}
                <div className="flex-1 flex flex-col items-center justify-center px-6 gap-6">
                    <div className="text-center">
                        <h3 className="text-5xl font-bold text-gray-900">4</h3>
                        <p className="text-lg text-gray-600">KM Away</p>
                    </div>
                    <div className="text-center">
                        <h4 className="text-xl font-semibold text-gray-900">5 mins</h4>
                    </div>
                </div>

                {/* Finish Ride Button */}
                <div className="px-6 pb-6 flex gap-4">
                    <button 
                        onClick={() => setFinishRidePanel(true)}
                        className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
                    >
                        <i className="ri-arrow-up-wide-fill"></i>
                        Finish Ride
                    </button>
                </div>
            </div>

            {/* Finish Ride Modal */}
            <div ref={FinishRidePanelRef} className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-8 pt-12 rounded-t-3xl shadow-2xl">
                <FinishRide setFinishRidePanel={setFinishRidePanel} />
            </div>
        </div>
    )}
export default CaptainRiding;