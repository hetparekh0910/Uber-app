import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {CaptainDataContext} from "../context/CaptainContext";
import axios from "axios";



const CaptainSignup = () => {
  const navigate = useNavigate();
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [color, setColor] = useState("");
  const [plateNumber, setPlateNumber] = useState("");
  const [capacity, setCapacity] = useState("");
  const [vehicleType, setVehicleType] = useState("Car");
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const {captain ,setCaptain} = React.useContext(CaptainDataContext);
  
  const submitHandler = async (e) => { 
    e.preventDefault();
    setErrors([]);
    setSuccess("");

    // Client-side validations FIRST
    const localErrors = [];
    if (!firstname || firstname.trim().length < 1) {
      localErrors.push({ msg: "First name is required" });
    }
    if (!lastname || lastname.trim().length < 1) {
      localErrors.push({ msg: "Last name is required" });
    }
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      localErrors.push({ msg: "Valid email is required" });
    }
    if (!password || password.length < 6) {
      localErrors.push({ msg: "Password must be at least 6 characters" });
    }
    if (password !== confirmPassword) {
      localErrors.push({ msg: "Passwords do not match" });
    }

    if (localErrors.length) {
      setErrors(localErrors);
      return;
    }

    setLoading(true);

    // NOW make the API call
    try {
      const captainData = {
        fullname: { 
          firstname: firstname.trim(), 
          lastname: lastname.trim()
        },
        email: email.trim(),
        password,
        vehicleDetails: {
          color: color.trim(),
          plateNumber: plateNumber.trim().toUpperCase(),
          capacity: parseInt(capacity) || 1,
          vehicleType: vehicleType
        }
      };

      // Log the data being sent
      console.log("Sending captain data:", captainData);

      const response = await axios.post("http://localhost:4000/captains/register", captainData);
      
      if (response.status === 201) {
        const data = response.data;
        setCaptain(data.captain);
        localStorage.setItem('token', data.token);
        
        // Console log captain details
        console.log("Captain Created Successfully!");
        console.log("Name:", `${firstname} ${lastname}`);
        console.log("Email:", email);
        console.log("Password:", password);
        
        setSuccess("Registration successful — redirecting...");
        setTimeout(() => navigate('/captain-home'), 1200);
      }
    } catch (err) {
      console.log("Error response:", err.response);
      console.log("Error message:", err.message);
      
      if (err.response && err.response.data) {
        const data = err.response.data;
        console.log("Backend error data:", data);
        
        if (data.errors) {
          setErrors(data.errors.map((e) => ({ msg: e.msg || e.message || JSON.stringify(e) })));
        } else if (data.error) {
          setErrors([{ msg: data.error }]);
        } else {
          setErrors([{ msg: "Registration failed - " + JSON.stringify(data) }]);
        }
      } else {
        setErrors([{ msg: err.message || "Network error — please try again" }]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-7 h-screen flex flex-col justify-between">
      <div>
        <img
          className="w-17 mb-2"
          src="https://imgs.search.brave.com/a3HhyUCuGDOeKnTVSdlbMbnT5m5HrO_r5pL2cEfYE8c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvdWJl/ci1sb2dvLnBuZw"
          alt="logo"
        />

        <form onSubmit={submitHandler}>
          <h3 className="text-xl mb-2">What's your name?</h3>
          <div className="flex gap-3 mb-2">
            <input
              required
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
              className="bg-[#eeeeee] rounded px-4 py-2 border w-1/2 text-lg placeholder:text-base"
              type="text"
              placeholder="First name"
            />
            <input
              required
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
              className="bg-[#eeeeee] rounded px-4 py-2 border w-1/2 text-lg placeholder:text-base"
              type="text"
              placeholder="Last name"
            />
          </div>

          <h3 className="text-xl mb-2">What's your Email?</h3>
          <input
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-[#eeeeee] mb-2 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
            type="email"
            placeholder="email@example.com"
          />

          <h3 className="text-xl mb-2">Create a Password</h3>
          <input
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-[#eeeeee] mb-2 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
            type="password"
            placeholder="Enter your password"
          />

          <h3 className="text-xl mb-2">Confirm Password</h3>
          <input
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="bg-[#eeeeee] mb-2 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
            type="password"
            placeholder="Confirm your password"
          />

          <h3 className="text-xl mb-2">Vehicle Color</h3>
          <input
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="bg-[#eeeeee] mb-2 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
            type="text"
            placeholder="e.g., Blue, Red, White"
          />

          <h3 className="text-xl mb-2">Plate Number</h3>
          <input
            value={plateNumber}
            onChange={(e) => setPlateNumber(e.target.value)}
            className="bg-[#eeeeee] mb-2 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
            type="text"
            placeholder="e.g., ABC1234"
          />

          <h3 className="text-xl mb-2">Vehicle Capacity</h3>
          <input
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="bg-[#eeeeee] mb-2 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
            type="number"
            placeholder="e.g., 4"
            min="1"
          />

          <h3 className="text-xl mb-2">Vehicle Type</h3>
          <select
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            className="bg-[#eeeeee] mb-2 rounded px-4 py-2 border w-full text-lg"
          >
            <option value="Car">Car</option>
            <option value="Bike">Bike</option>
            <option value="Auto">Auto</option>
          </select>

          {errors.length > 0 && (
            <div className="mb-4 text-red-600 text-sm">
              {errors.map((err, idx) => (
                <div key={idx}>• {err.msg}</div>
              ))}
            </div>
          )}

          {success && <div className="mb-4 text-green-600 text-sm">{success}</div>}

          <p className="text-center text-sm">
            Already have an account? <Link to="/captain-login" className="text-blue-600">Sign in</Link>
          </p>

          <button
            disabled={loading}
            className="w-full bg-[#111] text-white font-semibold py-3 rounded mt-2"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <div style={{ marginTop: '20px' }}>
          <Link to="/signup" className="w-full bg-[#345511] flex items-center justify-center text-white font-semibold px-4 py-2 rounded mt-2 placeholder:text-base">
            Sign Up as User
          </Link>
        </div>
      </div>

      <footer>
        <h5 className="text-sm s-10 font-light c-#CEDFDD">
          By continuing, you agree to calls, including by autodialer, WhatsApp, or texts from Uber and its affiliates.
        </h5>
      </footer>
    </div>
  );
};

export default CaptainSignup;



//chnages in the number of passengers for the types of vehicles. 
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const CaptainSignup = () => {
//   const navigate = useNavigate();
//   const [firstname, setFirstname] = useState("");
  

//   const [lastname, setLastname] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [color, setColor] = useState("");
//   const [plateNumber, setPlateNumber] = useState("");
//   const [vehicleType, setVehicleType] = useState("Car");
//   const [errors, setErrors] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState("");

//   // Auto-calculate max passengers based on vehicle type
//   const getMaxPassengers = () => {
//     if (vehicleType === "Bike") return 1;
//     if (vehicleType === "Auto") return 3;
//     if (vehicleType === "Car") return 4;
//     return 4; // fallback
//   };

//   const getCapacityInfo = () => {
//     if (vehicleType === "Bike") return "1 passenger only (+ driver)";
//     if (vehicleType === "Auto") return "Up to 3 passengers (+ driver)";
//     if (vehicleType === "Car") return "Up to 4 passengers (+ driver)";
//     return "";
//   };

//   const submitHandler = async (e) => {
//     e.preventDefault();
//     setErrors([]);
//     setSuccess("");

//     // Client-side validations
//     const localErrors = [];
//     if (!firstname?.trim()) localErrors.push({ msg: "First name is required" });
//     if (!lastname?.trim()) localErrors.push({ msg: "Last name is required" });
//     if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
//       localErrors.push({ msg: "Valid email is required" });
//     }
//     if (!password || password.length < 6) {
//       localErrors.push({ msg: "Password must be at least 6 characters" });
//     }
//     if (password !== confirmPassword) {
//       localErrors.push({ msg: "Passwords do not match" });
//     }
//     if (!color?.trim()) localErrors.push({ msg: "Vehicle color is required" });
//     if (!plateNumber?.trim()) localErrors.push({ msg: "Plate number is required" });

//     if (localErrors.length > 0) {
//       setErrors(localErrors);
//       return;
//     }

//     setLoading(true);

//     try {
//       const res = await fetch("http://localhost:4000/captains/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           fullname: {
//             firstname: firstname.trim(),
//             lastname: lastname.trim(),
//           },
//           email: email.trim(),
//           password,
//           vehicleDetails: {
//             color: color.trim(),
//             plateNumber: plateNumber.trim().toUpperCase(),
//             vehicleType,
//             capacity: getMaxPassengers() + 1, // Total seats including driver (for backend)
//             maxPassengers: getMaxPassengers(), // Clear field for ride logic later
//           },
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         const errMsg = data.errors
//           ? data.errors.map((e) => e.msg || e.message).join(", ")
//           : data.error || "Registration failed";
//         setErrors([{ msg: errMsg }]);
//       } else {
//         setSuccess("Registration successful! Redirecting to login...");
//         setTimeout(() => navigate("/captain-login"), 1500);
//       }
//     } catch (err) {
//       setErrors([{ msg: "Network error — please check your connection" }]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-7 h-screen flex flex-col justify-between bg-white">
//       <div>
//         <img
//           className="w-16 mb-4"
//           src="https://imgs.search.brave.com/a3HhyUCuGDOeKnTVSdlbMbnT5m5HrO_r5pL2cEfYE8c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvdWJl/ci1sb2dvLnBuZw"
//           alt="logo"
//         />

//         <form onSubmit={submitHandler} className="space-y-4">
//           <h3 className="text-2xl font-semibold mb-3">Captain Registration</h3>

//           <div className="flex gap-3">
//             <input
//               required
//               value={firstname}
//               onChange={(e) => setFirstname(e.target.value)}
//               className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-1/2 text-lg placeholder:text-base focus:outline-none focus:border-black"
//               type="text"
//               placeholder="First name"
//             />
//             <input
//               required
//               value={lastname}
//               onChange={(e) => setLastname(e.target.value)}
//               className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-1/2 text-lg placeholder:text-base focus:outline-none focus:border-black"
//               type="text"
//               placeholder="Last name"
//             />
//           </div>

//           <input
//             required
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full text-lg placeholder:text-base focus:outline-none focus:border-black"
//             type="email"
//             placeholder="email@example.com"
//           />

//           <input
//             required
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full text-lg placeholder:text-base focus:outline-none focus:border-black"
//             type="password"
//             placeholder="Create password (min 6 chars)"
//           />

//           <input
//             required
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full text-lg placeholder:text-base focus:outline-none focus:border-black"
//             type="password"
//             placeholder="Confirm password"
//           />

//           <input
//             required
//             value={color}
//             onChange={(e) => setColor(e.target.value)}
//             className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full text-lg placeholder:text-base focus:outline-none focus:border-black capitalize"
//             type="text"
//             placeholder="Vehicle color (e.g. Black, White, Silver)"
//           />

//           <input
//             required
//             value={plateNumber}
//             onChange={(e) => setPlateNumber(e.target.value)}
//             className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full text-lg placeholder:text-base focus:outline-none focus:border-black uppercase"
//             type="text"
//             placeholder="Plate number (e.g. DL10AB1234)"
//           />

//           {/* Vehicle Type with Info */}
//           <div>
//             <label className="block text-xl font-medium mb-2">Vehicle Type</label>
//             <select
//               value={vehicleType}
//               onChange={(e) => setVehicleType(e.target.value)}
//               className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full text-lg focus:outline-none focus:border-black"
//             >
//               <option value="Car">Car (Sedan/Hatchback)</option>
//               <option value="Auto">Auto Rickshaw</option>
//               <option value="Bike">Bike / Scooter</option>
//             </select>
//             <p className="text-sm text-gray-600 mt-2 font-medium">
//               {getCapacityInfo()}
//             </p>
//           </div>

//           {/* Errors & Success */}
//           {errors.length > 0 && (
//             <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded">
//               {errors.map((err, idx) => (
//                 <div key={idx}>• {err.msg}</div>
//               ))}
//             </div>
//           )}

//           {success && (
//             <div className="bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded">
//               {success}
//             </div>
//           )}

//           <button
//             disabled={loading}
//             className="w-full bg-black text-white font-bold py-4 rounded-lg mt-4 hover:bg-gray-900 transition disabled:opacity-70"
//           >
//             {loading ? "Creating Account..." : "Register as Captain"}
//           </button>

//           <p className="text-center text-sm text-gray-600 mt-4">
//             Already have an account?{" "}
//             <Link to="/captain-login" className="text-blue-600 font-medium">
//               Sign in
//             </Link>
//           </p>
//         </form>

//         <div className="mt-6">
//           <Link
//             to="/signup"
//             className="block text-center w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition"
//           >
//             Sign Up as Passenger
//           </Link>
//         </div>
//       </div>

//       <footer className="text-xs text-gray-500 text-center mt-8">
//         By continuing, you agree to our Terms of Service and Privacy Policy.
//       </footer>
//     </div>
//   );
// };

// export default CaptainSignup;



//optional (much better ui and ux and the components compared to the original one )
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const CaptainSignup = () => {
//   const navigate = useNavigate();
//   const [firstname, setFirstname] = useState("");
//   const [lastname, setLastname] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [color, setColor] = useState("");
//   const [plateNumber, setPlateNumber] = useState("");
//   const [capacity, setCapacity] = useState("");
//   const [vehicleType, setVehicleType] = useState("Car");
//   const [errors, setErrors] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState("");

//   const submitHandler = async (e) => {
//     e.preventDefault();
//     setErrors([]);
//     setSuccess("");

//     const localErrors = [];
//     if (!firstname.trim()) localErrors.push({ msg: "First name is required" });
//     if (!lastname.trim()) localErrors.push({ msg: "Last name is required" });
//     if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
//       localErrors.push({ msg: "Valid email is required" });
//     if (!password || password.length < 6)
//       localErrors.push({ msg: "Password must be at least 6 characters" });
//     if (password !== confirmPassword)
//       localErrors.push({ msg: "Passwords do not match" });

//     if (localErrors.length > 0) {
//       setErrors(localErrors);
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:4000/captains/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           fullname: { firstname: firstname.trim(), lastname: lastname.trim() },
//           email: email.trim(),
//           password,
//           vehicleDetails: {
//             color: color.trim(),
//             plateNumber: plateNumber.trim().toUpperCase(),
//             capacity: parseInt(capacity) || 1,
//             vehicleType,
//           },
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         if (data.errors) {
//           setErrors(
//             data.errors.map((e) => ({
//               msg: e.msg || e.message || JSON.stringify(e),
//             }))
//           );
//         } else if (data.error) {
//           setErrors([{ msg: data.error }]);
//         } else {
//           setErrors([{ msg: "Registration failed" }]);
//         }
//       } else {
//         setSuccess("Registration successful — redirecting...");
//         setTimeout(() => navigate("/captain-login"), 1500);
//       }
//     } catch (err) {
//       setErrors([{ msg: "Network error — please try again" }]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-7 h-screen flex flex-col justify-between bg-white">
//       <div>
//         <img
//           className="w-16 mb-4"
//           src="https://imgs.search.brave.com/a3HhyUCuGDOeKnTVSdlbMbnT5m5HrO_r5pL2cEfYE8c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvdWJl/ci1sb2dvLnBuZw"
//           alt="logo"
//         />

//         <form onSubmit={submitHandler} className="space-y-4">
//           <h3 className="text-2xl font-semibold mb-3">Captain Registration</h3>

//           {/* Name fields */}
//           <div className="flex gap-3">
//             <input
//               required
//               value={firstname}
//               onChange={(e) => setFirstname(e.target.value)}
//               className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-1/2 
//               text-lg placeholder:text-base focus:outline-none focus:border-black"
//               type="text"
//               placeholder="First name"
//             />
//             <input
//               required
//               value={lastname}
//               onChange={(e) => setLastname(e.target.value)}
//               className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-1/2 
//               text-lg placeholder:text-base focus:outline-none focus:border-black"
//               type="text"
//               placeholder="Last name"
//             />
//           </div>

//           {/* Email */}
//           <input
//             required
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full 
//             text-lg placeholder:text-base focus:outline-none focus:border-black"
//             type="email"
//             placeholder="email@example.com"
//           />

//           {/* Password */}
//           <input
//             required
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full 
//             text-lg placeholder:text-base focus:outline-none focus:border-black"
//             type="password"
//             placeholder="Create password (min 6 chars)"
//           />

//           {/* Confirm Password */}
//           <input
//             required
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full 
//             text-lg placeholder:text-base focus:outline-none focus:border-black"
//             type="password"
//             placeholder="Confirm password"
//           />

//           {/* Vehicle Color */}
//           <input
//             value={color}
//             onChange={(e) => setColor(e.target.value)}
//             className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full 
//             text-lg placeholder:text-base focus:outline-none focus:border-black capitalize"
//             type="text"
//             placeholder="Vehicle color"
//           />

//           {/* Plate Number */}
//           <input
//             value={plateNumber}
//             onChange={(e) => setPlateNumber(e.target.value)}
//             className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full 
//             text-lg placeholder:text-base focus:outline-none focus:border-black uppercase"
//             type="text"
//             placeholder="Plate number"
//           />

//           {/* Vehicle Capacity (Kept exactly as in Code 2) */}
//           <input
//             value={capacity}
//             onChange={(e) => setCapacity(e.target.value)}
//             className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full 
//             text-lg placeholder:text-base focus:outline-none focus:border-black"
//             type="number"
//             placeholder="Vehicle capacity"
//           />

//           {/* Vehicle Type */}
//           <div>
//             <label className="block text-xl font-medium mb-2">Vehicle Type</label>
//             <select
//               value={vehicleType}
//               onChange={(e) => setVehicleType(e.target.value)}
//               className="bg-[#eeeeee] rounded-lg px-4 py-3 border w-full text-lg
//               focus:outline-none focus:border-black"
//             >
//               <option value="Car">Car</option>
//               <option value="Bike">Bike</option>
//               <option value="Auto">Auto</option>
//             </select>
//           </div>

//           {/* Errors */}
//           {errors.length > 0 && (
//             <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded">
//               {errors.map((err, i) => (
//                 <div key={i}>• {err.msg}</div>
//               ))}
//             </div>
//           )}

//           {/* Success */}
//           {success && (
//             <div className="bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded">
//               {success}
//             </div>
//           )}

//           {/* Submit Button */}
//           <button
//             disabled={loading}
//             className="w-full bg-black text-white font-bold py-4 rounded-lg 
//             mt-4 hover:bg-gray-900 transition disabled:opacity-70"
//           >
//             {loading ? "Creating Account..." : "Register as Captain"}
//           </button>

//           {/* Already have account */}
//           <p className="text-center text-sm text-gray-600 mt-4">
//             Already have an account?{" "}
//             <Link to="/captain-login" className="text-blue-600 font-medium">
//               Sign in
//             </Link>
//           </p>
//         </form>

//         {/* Passenger signup */}
//         <div className="mt-6">
//           <Link
//             to="/signup"
//             className="block text-center w-full bg-green-700 hover:bg-green-800 
//             text-white font-semibold py-3 rounded-lg transition"
//           >
//             Sign Up as Passenger
//           </Link>
//         </div>
//       </div>

//       {/* Footer */}
//       <footer className="text-xs text-gray-500 text-center mt-8">
//         By continuing, you agree to our Terms of Service and Privacy Policy.
//       </footer>
//     </div>
//   );
// };

// export default CaptainSignup;
