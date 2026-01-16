import React from 'react'
import {FaPlus } from "react-icons/fa";
import IconButton from './IconButton'

const MenuItem = ({name, price, image, description, onAdd}) => {
  return (
    <div className="relative bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden h-full flex flex-col">
      <div className="relative bg-gradient-to-b from-[oklch(97.9%_0.013_255.508)] to-white p-4 flex items-center justify-center min-h-48">
        <img
          src={image}
          alt={name}
          className="h-40 w-40 object-contain mx-auto"
        />
      </div>

      <div className="flex flex-col flex-1 p-5">
        <h4 className="font-roboto font-semibold text-lg text-gray-800 line-clamp-2">{name}</h4>
        <h5 className="text-sm text-gray-600 mt-1 line-clamp-2 flex-1">{description}</h5>
        
        <div className="flex items-center justify-between w-full mt-4 pt-4 border-t border-gray-100">
          <p className="text-xl font-bold text-[oklch(26.3%_0.066_243.157)]">₱{price}</p> 
          <IconButton type="icon" icon={<FaPlus />} onClick={onAdd} />
        </div>
      </div>
    </div>
  )
}

export default MenuItem
