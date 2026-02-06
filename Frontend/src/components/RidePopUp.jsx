import React from "react";
import driverImage from "../assets/driver-profile.png"

const RidePopUp =(props)=>{
    return (
        <div>
             <div>
      <h5 onClick={()=>{props.setridePopupPanel(false)}} className="p-2 text-center w-full absolute  top-0">
        <i className="text-3xl ri-arrow-down-wide-fill"></i>
      </h5>

      <h3 className="text-2xl font-semibold">New Ride Available</h3>
      <div className="flex items-center justify-between p-2 bg-yellow-400 rounded-lg mt-2">
        <div className="flex items-center gap-2">
            <img  className="h-18 w-18  rounded-full  object-cover " src={driverImage} alt="" />
            <h5 className="text-lg font-medium">Het Parekh </h5>
        
        </div>
        <h5 className="text-lg font-semibold">2.3 KM</h5>
      </div>
      <div className="flex gap-2 flex-col items-center justify-between">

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
              <h3 className="text-medium font-medium"> Cash
              </h3> 
              <p className="text-lg mt-1 text-gray-500">$190.20</p>
              
            </div>
          </div>
        </div>

        <button onClick={()=>{props.setconfirmRidePopupPanel(true)}} className="w-full mt-2 bg-green-600 text-white font-semibold rounded-sm">
          Accept Ride
        </button>
          <button onClick={()=>{props.setridePopupPanel(false)}} className="w-full mt-2 bg-gray-300 text-gray-700 font-semibold rounded-sm">
          Decline
        </button>
      </div>
    </div>
        </div>
    )
}
export default RidePopUp;