import React from 'react'
import { getInitials } from '../../utils/helper'

const CharAvatar = ({ name,width,height,style }) => {
  return (
    <div className={`${width || 'w-12'} ${height || 'h-12'}  
    ${style ||''}text-gray-900  flex items-center justify-center font-medium rounded-full
    bg-gray-100`}>
    {getInitials(name||"")}
     
      
    </div>
  );
};

export default CharAvatar;
