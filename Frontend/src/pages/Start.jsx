import React from "react";
import { Link } from "react-router-dom";
const Start =()=>{
    return (
 <div >

    <div className='bg-cover bg-center bg-[url(https://plus.unsplash.com/premium_photo-1737012422783-590bdd55f7e6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fHRyYWZmaWMlMjBsaWdodHxlbnwwfHwwfHx8MA%3D%3D)] h-screen flex pt-8  flex justify-between  flex-col w-full bg-red-400 ' >
        <img  className="w-25 pl-8" src="https://imgs.search.brave.com/a3HhyUCuGDOeKnTVSdlbMbnT5m5HrO_r5pL2cEfYE8c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvdWJl/ci1sb2dvLnBuZw" alt="logo" />
        <div className="bg-white pb-7 py-4 px-4">
            <h2 className="text-3xl font-bold">Get Started With Uber</h2>
            <Link to='/login' className="flex items-center justify-center w-full bg-black text-white py-3 rounded mt-2  ">Continue</Link>
        </div>
    </div>
 </div>

)}
export default Start;