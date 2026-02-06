import React from "react";
import customerImage from "../assets/Customer-App.png"
import altoImage from "../assets/alto.png"
import { Link } from "react-router-dom";


const Riding =()=>{
    return <div className="h-screen">
        <Link to="/home" className="fixed h-10 top-1 w-10 bg-[#CDCDCD] flex items-center justify-center rounded-full ">
            <i className="text-lg ri-home-4-line"></i>
        </Link>
        <div className="h-[60%]">
        <img className="h-full w-full object-cover" src={customerImage} alt="" />
        </div>
        <div className="h-[40%]">
        <div className="flex items-center justify-between border rounded-xl p-4 mb-5">
                <div>
                  <p className="text-sm text-gray-500">Driver</p>
                  <h4 className="text-lg font-semibold">Suresh</h4>
        
                  <p className="text-sm text-gray-500 mt-1">Vehicle</p>
                  <p className="font-medium">Chery Red Alto, <span>DL 1C AB 3630</span></p>
        
            
                  <p className="text-sm text-gray-500 mt-1">The Otp for the Ride is :</p>
                  <p className="font-medium text-2xl"> 4096</p>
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
              <div className="flex items-center justify-between">
                <p className="text-gray-600">Total Fare</p>
                <p className="text-lg font-semibold">₹178</p>
              </div>
        
              {/* Payment Method */}
              <div className="flex items-center gap-1">
                <i className="ri-money-rupee-circle-fill text-xl"></i>
                <p className="font-medium">Cash</p>
              </div>
              <button className=" ml-5 mr-5 w-[90%] h-10 mt-2 bg-green-600 text-white font-semibold rounded-lg" >Make Payment</button>
        </div>
    </div>
}
export default Riding;
