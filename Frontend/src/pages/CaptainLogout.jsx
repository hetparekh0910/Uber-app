import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CaptainLogout = () => {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  React.useEffect(() => {
    axios.get("http://localhost:4000/captains/logout", {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    }).then((response) => {
      if (response.status === 200) {
        localStorage.removeItem('token');
        console.log("Captain logged out successfully");
        navigate('/captain-login');
      }
    }).catch((err) => {
      console.error("Logout error:", err);
      // Still redirect even if logout fails
      localStorage.removeItem('token');
      console.log("Captain logged out (error during API call)");
      navigate('/captain-login');
    });
  }, [token, navigate]);

  return <div>Captain Logout Page</div>;
}

export default CaptainLogout;
