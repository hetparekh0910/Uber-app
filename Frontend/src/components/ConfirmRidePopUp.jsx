import React, { useState } from "react";
import driverImage from "../assets/driver-profile.png";
import { Link } from "react-router-dom";

const ConfirmRidePopUp=(props)=>{
    const [Otp , setOtp] = useState(" ");

    return (
        <div>
                  <div>
           <h5 onClick={()=>{props.setridePopupPanel(false)}} className="p-2 text-center w-full absolute  top-0">
             <i className="text-3xl ri-arrow-down-wide-fill"></i>
           </h5>
     
           <h3 className="text-2xl font-semibold">Confirm  Ride </h3>
           <div className="flex items-center justify-between p-2 bg-[#143244] rounded-lg mt-2">
             <div className="flex items-center gap-2">
                 <img  className="h-18 w-18  rounded-full  object-cover " src={driverImage} alt="" />
                 <h5 className="text-lg font-medium text-white">Het Parekh </h5>
             
             </div>
             <h5 className="text-lg font-semibold text-white">2.3 KM</h5>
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
                   <h3 className="text-lg font-medium">19th HR road</h3>
                   <p className="text-gray-500 mt-1">Inorbit Tower</p>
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

            <input value={Otp} onChange={(e)=> setOtp(e.target.value)}  type="text" placeholder="Enter OTP " className="bg-[#eee] px-4 py-3 font-mono text-lg rounded-lg  w-full  mt-4   mb-3"/>
            
             <Link  to='/captain-riding' onClick={()=>{}} className="w-full mt-2 text-center  bg-green-600 text-white font-semibold rounded-sm">
               Confirm Ride
             </Link>
               <button onClick={()=>{props.setconfirmRidePopupPanel(false); props.setridePopupPanel(false)}} className="w-full mt-1 bg-gray-300 text-gray-700 font-semibold rounded-sm">
               Decline
             </button>
          
           </div>
         </div>
             </div>
    )
}
export default ConfirmRidePopUp;