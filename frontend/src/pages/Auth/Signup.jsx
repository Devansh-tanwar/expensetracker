import React from 'react'
import AuthLayout from '../../components/layouts/AuthLayout'
import { useState,useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../../components/Inputs/Input'
import { Link, } from 'react-router-dom'
import { validateEmail } from '../../utils/helper'
import ProfilePhoto from '../../components/Inputs/ProfilePhoto';
import { API_PATHS } from '../../utils/apipath';
import { UserContext } from '../../context/userContext';
import axiosInstance from '../../utils/axiosinstance'

const Signup = () => {
  const [profilepic, setprofilepic]= useState(null);
  const [name, setname]= useState("");
  const [email, setemail]= useState("");
  const[password, setpassword]= useState("");
  const[cpassword, setcpassword]= useState("");
  const[error, seterror]= useState("");

  const {updateUser}=useContext(UserContext);

  const navigate= useNavigate();

  const handleSubmit= async (e) => {
    e.preventDefault();

    if(!name){
      seterror("please enter your name");
      return;
    }

    if (!validateEmail(email)) {
      seterror("Invalid email");
      return;
    }

    if (password !== cpassword) {
      seterror("Passwords do not match");
      return;
    }
    seterror("");

    // Perform signup logic here
    try{

      if(profilepic){
        const imgUploadRes= await uploadImage(profilepic);
        profileImageUrl=imgUploadRes.imageUrl||"";
      }
      const response= await axiosInstance.post(API_PATHS.AUTH.REGISTER,{
        name,
        email,
        password,
        profileImageUrl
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
};

  return (
    <AuthLayout>
      
      <div className="h-auto md:h-full mt-10 md:mt-0 flex flex-col justify-center ">
        <h3 className="text-xl font semibold text-black">Create an Account </h3>
        <p className='text-xs text-slate-700  mt-[5px] mb-6'> Please enter your details to signup </p>
        <form onSubmit={handleSubmit}>



          <ProfilePhoto image={profilepic} setImage={setprofilepic} />
          <Input 
            value={name}
            onChange={(e) => setname(e.target.value)}
            placeholder="Name"
            label="Full Name"
            type="text"
          />
          <Input 
            value={email}
            onChange={(e) => setemail(e.target.value)}
            placeholder="Email"
            label="Email"
            type="email"
          />
          <Input 
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            placeholder="Password"
            type="password"
            className="mb-4"
          />
          <Input 
            value={cpassword}
            onChange={(e) => setcpassword(e.target.value)}
            placeholder="Confirm Password"
            type="password"
            className="mb-4"
          />
          {error && <p className="text-red-500 text-xs">{error}</p>}
          <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded">
            Sign Up
          </button>
        </form>
      </div>

    </AuthLayout>
  )
}

export default Signup
