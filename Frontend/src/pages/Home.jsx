import React, { use, useRef } from "react";
import CustomerAppImage from "../assets/Customer-App.png";
import { useState } from "react";
import { useGSAP } from '@gsap/react';
import 'remixicon/fonts/remixicon.css';
import carImage from "../assets/image-removebg-preview.png"
import bikeImage from "../assets/bike.png"
import autoImage from "../assets/auto.png"
import VehiclePanel from "../components/VehiclePanel";
import gsap from "gsap";
import LocationSearchPanel from "../components/LocationSearchPanel";
import ConfirmRide from "../components/ConfirmRide";
import LookingForDriver from "../components/LookingForDriver";
import WaitingForDriver from "../components/WaitingForDriver";
const Home =()=>{
   const [pickup, setPickup] = useState("");
   const [dropoff, setDropoff] = useState("");
   const [panelOpen, setPanelOpen] = useState(false);
   const panelRef= useRef(null);
   const panelCloseRef= useRef(null);
   const vehiclePanelRef= useRef(null);
   const confirmRidePanelRef= useRef(null);
   const vehicleFoundRef= useRef(null);
   const waitingForDriverRef= useRef(null);
   const [vehiclePanel, setVehiclePanel] = useState(false);
   const [confirmRidePanel , setConfirmRidePanel] = useState(false); 
   const [selectedVehicle, setSelectedVehicle] = useState(null);
   const [vehicleFound, setVehicleFound] = useState(false);
   const [waitingForDriver, setWaitingForDriver] = useState(false);
   const submitHandler =(e)=>{
      e.preventDefault();
      alert("Ride Requested Successfully!");
   }  


   useGSAP(function() {
      if(panelOpen){
         gsap.to(panelRef.current,{
            height: "70%",
         }) ,
         gsap.to(panelCloseRef.current,{
            opacity: 1,
         });
      } else {
         gsap.to(panelRef.current,{
            height: "0%",
         }), 
         gsap.to(panelCloseRef.current,{
            opacity: 0,
         });
      }
   }, [panelOpen]); 

   useGSAP(function() {
      if(vehiclePanel){
         gsap.to(vehiclePanelRef.current,{
         transform: "translateY(0%)",
         }) 
      } else {
         gsap.to(vehiclePanelRef.current,{
            transform: "translateY(100%)",
         }) 
       }
   }, [vehiclePanel]);


      useGSAP(function() {
      if(confirmRidePanel){
         gsap.to(confirmRidePanelRef.current,{
         transform: "translateY(0%)",
         }) 
      } else {
         gsap.to(confirmRidePanelRef.current,{
            transform: "translateY(100%)",
         }) 
       }
   }, [confirmRidePanel]);


      useGSAP(function() {
      if(vehicleFound){
         gsap.to(vehicleFoundRef.current,{
         transform: "translateY(0%)",
         }) 
      } else {
         gsap.to(vehicleFoundRef.current,{
            transform: "translateY(100%)",
         }) 
       }
   }, [vehicleFound]);
      

   useGSAP(() => {
  if (waitingForDriver) {
    gsap.to(waitingForDriverRef.current, {
      transform: "translateY(0%)",
    });
  } else {
    gsap.to(waitingForDriverRef.current, {
      transform: "translateY(100%)",
    });
  }
}, [waitingForDriver]);


    return (
 <div className="relative overflow-hidden "> 
 <img className="w-20 ml-5 absolute top-5" src="https://imgs.search.brave.com/a3HhyUCuGDOeKnTVSdlbMbnT5m5HrO_r5pL2cEfYE8c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvdWJl/ci1sb2dvLnBuZw" alt="logo" />
<div onClick={()=>{setVehiclePanel(false)}} className="h-screen w-screen">
   <img className="h-full w-full object-cover" src={CustomerAppImage} alt="Customer App" />
</div>
<div className="flex flex-col justify-end h-screen absolute top-0 w-full"> 
   <div className="h-[30%] p-5 bg-white ">
      <h5 ref={panelCloseRef} onClick={()=>{
         setPanelOpen(false)
      }} className="absolute top-0 left-5 text-lg opacity-0 ">
       <i className="ri-arrow-down-s-line"></i>
      </h5>
       <h4 className="text-2xl font-semibold pb-4">Find a trip</h4>
   <form onSubmit={(e) => {
      submitHandler(e);
   }}>
      <input onClick={(e)=>{setPanelOpen(true)}} value={pickup} onChange={(e) => setPickup(e.target.value)} type="text" placeholder="Enter your Pick-up location" className="bg-[#eee] px-8 py-4 text-base rounded-lg w-full mt-3z"/>
      <input onClick={(e)=>{setPanelOpen(true)}} value={dropoff} onChange={(e) => setDropoff(e.target.value)} type="text" placeholder="Enter your Drop-off location" className="bg-[#eee] px-8 py-4 text-base rounded-lg w-full mt-3 mb-4"/>
      {/* <button type="submit" className="w-full bg-black text-white py-2 rounded">Request Ride</button> */}
   </form>
   </div>
   <div ref={panelRef} className="h-0 bg-white ">
      <LocationSearchPanel panelOpen={panelOpen} setPanelOpen={setPanelOpen} vehiclePanel={vehiclePanel} setVehiclePanel={setVehiclePanel}/>

</div>
  
</div>
 <div ref={vehiclePanelRef} className="fixed  w-full z-10 bottom-0 translate-y-full bg-white px-3 py-8 pt-14">
   <VehiclePanel setConfirmRidePanel={setConfirmRidePanel} setVehiclePanel={setVehiclePanel} setSelectedVehicle={setSelectedVehicle}/>
</div>
 <div ref={confirmRidePanelRef} className="fixed  w-full z-10 bottom-0 translate-y-full bg-white px-3 py-8 pt-12">
   <ConfirmRide selectedVehicle={selectedVehicle} setConfirmRidePanel={setConfirmRidePanel} setVehiclePanel={setVehiclePanel} setVehicleFound={setVehicleFound}   />
 </div>
  <div ref={vehicleFoundRef} className="fixed  w-full z-10 bottom-0 translate-y-full bg-white px-3 py-8 pt-12">
   <LookingForDriver setConfirmRidePanel={setConfirmRidePanel} setVehicleFound={setVehicleFound}  setWaitingForDriver={setWaitingForDriver} vehicleFound={vehicleFound}/>
   </div>
 
  <div ref={waitingForDriverRef} className="fixed  w-full z-20 bottom-0 translate-y-full bg-white px-3 py-8 pt-12">
   <WaitingForDriver  
   setConfirmRidePanel={setConfirmRidePanel}
  setVehicleFound={setVehicleFound}
  setWaitingForDriver={setWaitingForDriver}
  />
   </div>
</div>       ); 
}
export default Home;




        