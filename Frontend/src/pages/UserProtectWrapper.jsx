import { useContext } from "react";
import React from "react";
import { UserDataContext } from "../context/Usercontext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const UserProtectWrapper = ({
     children
    }) => {
   const token = localStorage.getItem('token');
    const navigate = useNavigate();

    useEffect(() => {
    if(!token){
        navigate('/login');
    }
    }, [token, navigate]);
    return (
    <>
    {children}
    </>
);}
export default UserProtectWrapper;