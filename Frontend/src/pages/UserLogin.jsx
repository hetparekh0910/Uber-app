import React,{useState} from "react";
import { Link } from "react-router-dom";
import { useContext } from "react"; 
import { UserDataContext } from "../context/Usercontext";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const  UserLogin=()=>{
    const [email,setEmail]=useState();
    const [password,setPassword]=useState("");
    const [userData,setUserData]=useState({});  

    const {user,setUser}=useContext(UserDataContext);
    const navigate=useNavigate();

    

    const submitHandler= async(e)=>{
        e.preventDefault();
        const userData=({
            email:email,
            password:password
        });

        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/login`, userData);
        
        if(response.status===200){
            const data = response.data;
            localStorage.setItem('token', data.token);
            setUser(data.user);
            navigate('/home');
        }
        console.log(email,password);
        setEmail("");
        setPassword("");
        //add login logic here
    }
    return (
        <div className="p-7 h-screen flex flex-col justify-between ">
            <div>
             <img  className="w-17" pl-8 src="https://imgs.search.brave.com/a3HhyUCuGDOeKnTVSdlbMbnT5m5HrO_r5pL2cEfYE8c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvdWJl/ci1sb2dvLnBuZw" alt="logo" />

            <form onSubmit={(e)=>{
                submitHandler(e);

            }}>
                <h3 className="text-xl mb-2 ">What's your Email?</h3>
                <input required
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value);
                }}
                className="bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
                type="email" placeholder="email@example.com" />

                <h3 className="text-xl mb-2 ">Enter your Password</h3>

                <input required 
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value);
                }}  
                className="bg-[#eeeeee] mb-2 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
                type="password" placeholder="Enter your password" />

                <p className="text-center">New here?<Link to='/signup' className="text-blue-600">Create New Account</Link></p>
                <button className="w-full bg-[#111] text-white font-semibold py-3 rounded mt-2  ">Submit</button>

            </form>
            </div>
            <div>
                <Link to ='/captain-login' className="w-full bg-[#E0C762] flex items-center justify-center text-white font-semibold px-4  py-2 rounded mt-2 placeholder:text-base">
                    Sign In as Captain
                </Link>
            </div>
             <footer>
            <h5 className="text-sm s-10 font-light c-#CEDFDD">By continuing, you agree to calls, including by autodialer, WhatsApp, or texts from Uber and its affiliates.</h5>
            </footer>
        </div>
    )
}
export default UserLogin;