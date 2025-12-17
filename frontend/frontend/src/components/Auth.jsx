import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = "http://localhost:3000/api/auth";

const Auth = () => {

  const navigate = useNavigate();

  const [isRegister, setRegister] = useState(true);

  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: ""
  });

  const handleRegisterChange = (e) => {
    setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
  }

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  }

  const handleRegister = async(e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${API_BASE_URL}/register`, registerForm);
      alert(res.data.message);
      setRegister(false);
    }
    catch(err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  }

  const handleLogin = async(e) => {
    e.preventDefault();
    
    try {
      const res = await axios.post(`${API_BASE_URL}/login`, loginForm);
      alert(res.data.message);
      localStorage.setItem("token", res.data.token);

      navigate("/dashboard");
    }
    catch(err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  const inputStyle = "w-full p-3 mb-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-indigo-500 transition duration-150 ease-in-out";

  const buttonStyle = "w-full py-3 bg-indigo-600 text-white font-semibold rounded-2xl hover:bg-indigo-700 transition duration-150 ease-in-out shadow-md";

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-300">   
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md "> 
       
        {/* Toggle buttons */}
        <div className="flex justify-center mb-6">
          <button 
            className={`px-4 py-2 rounded-l font-semibold ${isRegister ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`} 
            onClick={() => setRegister(true)}
          >
            Register
          </button>

          <button 
            className={`px-6 py-2 rounded-l font-semibold transition ${!isRegister ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`} 
            onClick={() => setRegister(false)}
          >
            Login
          </button>
        </div>

        {/* Form */}
        {
        isRegister ? (

          <form onSubmit={handleRegister}>
            <input 
              className={inputStyle}  
              placeholder="Name" 
              name="name" 
              value={registerForm.name} 
              onChange={handleRegisterChange}
            /> 

            <input 
              className={inputStyle} 
              name="email" 
              placeholder="Email" 
              type="email"  
              value={registerForm.email} 
              onChange={handleRegisterChange} 
            /> 

            <input 
              className={inputStyle} 
              name="password"  
              placeholder="Password" 
              type="password"  
              value={registerForm.password} 
              onChange={handleRegisterChange} 
            /> 
                 
            <button type="submit" className={buttonStyle}>Register</button>
          </form>

        ) : (

          <form onSubmit={handleLogin}>
            <input  
              className={inputStyle} 
              name="email"  
              placeholder="Email" 
              type="email"  
              value={loginForm.email} 
              onChange={handleLoginChange}
            /> 

            <input  
              className={inputStyle} 
              name="password"  
              placeholder="Password" 
              type="password"  
              value={loginForm.password} 
              onChange={handleLoginChange} 
            /> 

            <button type="submit" className={buttonStyle}>Login</button>
          </form>

        )
        }

      </div>
    </div>
  );
};

export default Auth;
