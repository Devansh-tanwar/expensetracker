import React from 'react'

const DeleteAlert = ({content, onDelete}) => {
  return (
    <div>
        <p className='text-sm text-gray-600'>{content}</p>
        <div className='flex items-center  mt-6 justify-end'>
            <button 
            type="button"
            className="add-btn add-btn-fill" onClick={onDelete}>Delete</button>
            
        </div>
      
    </div>
  )
}

export default DeleteAlert
