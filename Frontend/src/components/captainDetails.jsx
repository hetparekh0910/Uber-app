import React from "react";
import driverImage from "../assets/driver-profile.png"
const CaptainDetails =()=>{
    return(
        <div>
  <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <img
              className="w-10 h-10 object-cover rounded-full"
              src={driverImage}
              alt="driver"
            />
            <h4 className="text-lg font-medium">Het Parekh</h4>
          </div>

          <div className="text-right">
            <h4 className="text-xl font-semibold">$295.03</h4>
            <p className="text-sm text-gray-500">Earned</p>
          </div>
        </div>

        <div className="flex p-3  rounded-sm justify-around gap-5 items-start">

          <div className="text-center">
            <i className="ri-timer-2-line text-3xl"></i>
            <h5 className="text-lg font-medium">10.2</h5>
            <p className="text-sm text-gray-600">Hours Online</p>
          </div>

          <div className="text-center ">
            <i className="ri-dashboard-3-line text-3xl"></i>
            <h5 className="text-lg font-medium">32</h5>
            <p className="text-sm text-gray-600">Trips</p>
          </div>

          <div className="text-center">
            <i className="ri-bookmark-fill text-3xl"></i>
            <h5 className="text-lg font-medium">4.8</h5>
            <p className="text-sm text-gray-600">Rating</p>
          </div>

        </div>
        </div>
    )
}
export default CaptainDetails;