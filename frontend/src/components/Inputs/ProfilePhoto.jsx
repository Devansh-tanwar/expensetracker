import React from 'react'
import { useRef, useState } from 'react';
import {LuUser,LuUpload, LuTrash2} from 'react-icons/lu'; 

const ProfilePhoto = ({ image, setImage }) => {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreview(null);
    inputRef.current.value = null;
  };
  const onChooseImage = () => {
    inputRef.current.click();
  };
   

  return <div className=" flex justify-center mb-4">
    <input 
      type="file" 
      ref={inputRef}
      onChange={handleImageChange}
      //style={{ display: 'none' }}
      accept="image/*"
      className="hidden"
    />
    {!image ? (
      <div className="w-20 h-20 flex items-center
      justify-center bg-purple-100 rounded-full relative">
        <LuUser className="text-4xl text-primary center"/>
        <button
        type="button"
        onClick={onChooseImage}
       className="w-8 h-8 flex items-center justify-center bg-primary text-black rounded-full absolute -bottom-1 -right-1"
        >

          <LuUpload />

        </button>
        </div>
    ) : (
      <div className="relative">
          <img
          src={preview} alt="Profile Preview" className="w-20 h-20 rounded-full object-cover" />
          <button
            type="button"
            onClick={handleRemoveImage}
            className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full absolute bottom-1 right-1"
            >
              <LuTrash2/>
            </button>
          </div>
    )}
   </div>

    
  
};



export default ProfilePhoto
