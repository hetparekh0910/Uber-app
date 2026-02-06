import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserDataContext } from "../context/Usercontext";
import axios from "axios";

const UserSignup = () => {
    const navigate = useNavigate();
    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");

    const { user, setUser } = useContext(UserDataContext);

    const submitHandler = async (e) => {
        e.preventDefault();
        setErrors([]);
        setSuccess("");
const newUser={
    fullname: { 
        firstname: firstname, 
        lastname: lastname
     },
    email: email,
    password
};
const response=await axios.post("http://localhost:4000/users/register", newUser);
console.log("response", response);  
if (response.status==201){

const data = response.data;
setUser(data.user);
localStorage.setItem('token', data.token);
navigate('/home');}



        // Client-side validations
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
        try {
            const res = await fetch("http://localhost:4000/users/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fullname: { firstname: firstname.trim(), lastname: lastname.trim() },
                    email: email.trim(),
                    password,
                }),
            });

            const data = await res.json();
            if (!res.ok) {
                // server may return { errors: [...] } or { error: '...' }
                if (data.errors) {
                    setErrors(data.errors.map((e) => ({ msg: e.msg || e.message || JSON.stringify(e) })));
                } else if (data.error) {
                    setErrors([{ msg: data.error }]);
                } else {
                    setErrors([{ msg: 'Registration failed' }]);
                }
            } else {
                setSuccess('Registration successful — you can now log in');
                // Store user in context
                setUser(data.user);
                // Navigate to login after short delay
                setTimeout(() => navigate('/login'), 1200);
            }
        } catch (err) {
            setErrors([{ msg: 'Network error — please try again' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-5 h-screen flex flex-col justify-between">
            <div>
                <img
                            className="w-13 mb-2"
                    src="https://imgs.search.brave.com/a3HhyUCuGDOeKnTVSdlbMbnT5m5HrO_r5pL2cEfYE8c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvdWJl/ci1sb2dvLnBuZw"
                    alt="logo"
                />

                <form onSubmit={submitHandler}>
                    <h3 className="text-sm mb-2">What's your name?</h3>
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

                                            <h3 className="text-sm mb-1.5">What's your Email?</h3>
                                            <input
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="bg-[#eeeeee] mb-2 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
                                                type="email"
                                                placeholder="email@example.com"
                                            />

                                            <h3 className="text-sm mb-2">Create a Password</h3>
                                            <input
                                                required
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="bg-[#eeeeee] mb-2 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
                                                type="password"
                                                placeholder="Enter your password"
                                            />

                                            <h3 className="text-sm mb-2">Confirm Password</h3>
                                            <input
                                                required
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                className="bg-[#eeeeee] mb-2 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
                                                type="password"
                                                placeholder="Confirm your password"
                                            />

                    {errors.length > 0 && (
                        <div className="mb-4 text-red-600">
                            {errors.map((err, idx) => (
                                <div key={idx}>{err.msg}</div>
                            ))}
                        </div>
                    )}

                    {success && <div className="mb-4 text-green-600">{success}</div>}

                    <p className="text-center">
                        Already have an account? <Link to="/login" className="text-blue-600">Log in</Link>
                    </p>

                                                        <button
                                                            disabled={loading}
                                                            className="w-full bg-[#111] text-white font-semibold py-3 rounded mt-2"
                                                        >
                                                            {loading ? 'Creating account...' : 'Create account'}
                                                        </button>
                </form>
            </div>

                                                <div style={{ marginTop: '50px' }}>
                                                        <Link to="/captain-signup" className="w-full bg-[#345511] flex items-center justify-center text-white font-semibold px-4 py-2 rounded mt-2 placeholder:text-base">
                                                                Sign Up as Captain
                                                        </Link>
                                                </div>

            <footer>
                <h5 className="text-sm s-10 font-light c-#CEDFDD">
                    By continuing, you agree to calls, including by autodialer, WhatsApp, or texts from Uber and its affiliates.
                </h5>
            </footer>
        </div>
    );
};

export default UserSignup;