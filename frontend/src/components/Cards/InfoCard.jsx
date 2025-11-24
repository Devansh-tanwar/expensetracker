import React from 'react'

const InfoCard = ({ icon, label, value, color }) => {
  return (
    <div className='flex gap-6 bg-white p-6 rounded-2xl shadow-md shadow-gray-100 border border-gray-200'>
      <div className={`w-14 h-14 flex items-center justify-center text-[26px] text-white ${color} rounded-full 
      drop-shadow-xl `}>
        {icon}
      </div>
      <div>
      <h4 className='text-gray-600 mb-1 text-sm'>{label}</h4>
      <h3 className='text-[22px]'>{value}</h3>
      </div>
      
    </div>
  )
}

export default InfoCard
