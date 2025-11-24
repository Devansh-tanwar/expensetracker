import React from 'react'
import AuthLayout from '../../components/layouts/AuthLayout'
import { useContext,useState } from 'react'
import Input from '../../components/Inputs/Input'
import { Link } from 'react-router-dom'
import { validateEmail } from '../../utils/helper'
import axiosInstance from '../../utils/axiosinstance'
import { API_PATHS } from '../../utils/apipath'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../../context/userContext'

const Login = () => {
  const [email, setemail]= useState("");
  const[password, setpassword]= useState("");
  const[error, seterror]= useState("");

  const {updateUser}=useContext(UserContext);
  const navigate= useNavigate();

const handleLogin= async(e)=>{
  e.preventDefault();
  if(!validateEmail(email)){
    seterror("please enter valid email");
    return;
  }
  if(!password){
    seterror("please enter the password");
    return;
  }
  seterror("");
  try{
    const response= await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
      email,
      password,
    });
    const {token,user}= response.data;
    if(token) {
      localStorage.setItem("token", token);
      updateUser (user);
      navigate("/dashboard");
  }}catch(err){
    if(error.response && error.response.data && error.response.data.message){
      seterror (error.response.data.message);
    } else {
      seterror("An error occurred. Please try again.");
    }
  }
}



  return (
    <AuthLayout >
      <div className="lg:w-[70%] 
      h-3/4 md:h-full flex flex-col
      justify-center ">
        <h3 className="text-2xl font-bold">welcome back</h3>
        <p className="text-xs text-slate-700 mt-[5px] mb-6"> please eter your details to login</p>

        <form onSubmit={handleLogin}>
          <Input 
          value={email}
          onChange={(e)=>setemail(e.target.value)}
          type="email"  
          label="Email Address"
          placeholder="Enter your email"
          
          />
          <Input 
          value={password}
          onChange={(e)=>setpassword(e.target.value)}
          type="password"  
          label="Password"
          placeholder="Enter your password"
          
          />
          {error && (
            <p className="text-sm text-red-500 pb-2">{error}</p>
          )}

          <button type="submit" className="btn-primary">
            Login
          </button>

          <p className="text-[13px] text-slate-800 mt-3">
            DON'T HAVE AN ACCOUNT?{""}
            <Link to="/signup" className="text-primary font-medium">Signup</Link>
          </p>
        </form>
        
        </div>
        </AuthLayout>
        )
  
}

export default Login
