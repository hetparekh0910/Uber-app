import React, { useState } from "react";
import { Link } from "react-router-dom";
import driverImage from "../assets/driver-profile.png";

const FinishRide = () => {
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState("");

    return (
        <div className="h-screen w-full bg-white flex flex-col overflow-hidden">
            {/* Header */}
            <div className="bg-green-600 text-white p-6 text-center flex-shrink-0">
                <i className="text-5xl ri-check-double-line"></i>
                <h2 className="text-2xl font-bold mt-3">Ride Completed!</h2>
                <p className="text-green-100 mt-1">Thank you for riding with us</p>
            </div>

            {/* Driver Info Card */}
            <div className="overflow-y-auto flex-1 px-4">
                <div className="bg-gray-50 p-4 mt-4 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <img src={driverImage} alt="driver" className="h-16 w-16 rounded-full object-cover border-2 border-green-600" />
                            <div>
                                <h4 className="text-lg font-semibold">Het Parekh</h4>
                                <div className="flex items-center gap-2 mt-1">
                                    <i className="text-yellow-500 ri-star-fill text-sm"></i>
                                    <span className="text-sm font-medium">4.8</span>
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-gray-500">Vehicle</p>
                            <p className="text-lg font-semibold">MH 02 AB 1234</p>
                            <p className="text-xs text-gray-500">Toyota Innova</p>
                        </div>
                    </div>
                </div>

                {/* Trip Details */}
                <div className="px-4 pb-4">
                    <h3 className="font-semibold text-gray-800 mb-3">Trip Details</h3>
                    
                    {/* Pickup Location */}
                    <div className="flex gap-2 pb-2">
                        <div className="flex flex-col items-center">
                            <i className="text-xl ri-map-pin-line text-green-600"></i>
                            <div className="w-0.5 h-12 bg-gray-300 my-2"></div>
                        </div>
                        <div className="flex-1">
                            <p className="text-xs text-gray-500 font-semibold">PICKUP</p>
                            <h4 className="text-base font-semibold">562/1A Shantaram Talao</h4>
                            <p className="text-xs text-gray-500">Malad West, Mumbai</p>
                        </div>
                    </div>

                    {/* Dropoff Location */}
                    <div className="flex gap-4 pb-4">
                        <div className="flex flex-col items-center">
                            <i className="text-2xl ri-map-pin-fill text-red-500"></i>
                        </div>
                        <div className="flex-1">
                            <p className="text-xs text-gray-500 font-semibold">DROPOFF</p>
                            <h4 className="text-base font-semibold">19th HR Road Inorbit Tower</h4>
                            <p className="text-xs text-gray-500">Malad East, Mumbai</p>
                        </div>
                    </div>
                </div>

                {/* Trip Stats */}
                <div className="grid grid-cols-3 gap-3 px-4 pb-4">
                    <div className="bg-gray-50 p-3 rounded-lg text-center border border-gray-200">
                        <p className="text-xs text-gray-500 font-semibold">DISTANCE</p>
                        <p className="text-lg font-bold text-gray-800">2.3 km</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg text-center border border-gray-200">
                        <p className="text-xs text-gray-500 font-semibold">DURATION</p>
                        <p className="text-lg font-bold text-gray-800">12 mins</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg text-center border border-gray-200">
                        <p className="text-xs text-gray-500 font-semibold">SPEED</p>
                        <p className="text-lg font-bold text-gray-800">11.5 km/h</p>
                    </div>
                </div>

                {/* Payment Details */}
                <div className="px-4 pb-4 border-t">
                    <h3 className="font-semibold text-gray-800 my-3">Fare Details</h3>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Ride Fare</span>
                            <span className="font-medium">₹156.50</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Surge Charge</span>
                            <span className="font-medium">₹0</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Tolls</span>
                            <span className="font-medium">₹0</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t">
                            <span className="font-semibold text-gray-800">Total</span>
                            <span className="font-bold text-lg text-gray-900">₹156.50</span>
                        </div>
                    </div>
                </div>

                {/* Rating Section */}
                <div className="px-4 pb-4 border-t">
                    <h3 className="font-semibold text-gray-800 my-3">Rate your ride</h3>
                    <div className="flex justify-center gap-2 mb-3">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                onClick={() => setRating(star)}
                                className="text-3xl transition-transform hover:scale-110"
                            >
                                <i className={star <= rating ? "ri-star-fill text-yellow-400" : "ri-star-line text-gray-300"}></i>
                            </button>
                        ))}
                    </div>
                    <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Share your feedback (optional)"
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm resize-none focus:outline-none focus:border-green-600"
                        rows="2"
                    ></textarea>
                     <Link
                    to="/home"
                    className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg text-center hover:bg-green-700 transition"
                >
                    Continue to Home
                </Link>
                </div>
            </div>

            {/* Action Buttons */}
           
        </div>
    );
};

export default FinishRide;