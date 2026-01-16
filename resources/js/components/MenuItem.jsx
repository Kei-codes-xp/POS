import React from 'react'
import {FaPlus } from "react-icons/fa";
import IconButton from './IconButton'

const MenuItem = ({name, price, image, description, onAdd}) => {
  return (
    <div className="relative border-2 border-sky-300 border-solid rounded-lg p-3 text-center bg-[oklch(97.9%_0.013_255.508)] mt-20 ">
    <img
        src={image}
        alt={name}
        className=" h-40 object-cover mx-auto -mt-20"
    />
    <div>
      <h4 className="mt-8 font-roboto tracking-tighter font-semibold text-xl text-gray-700">{name}</h4>
      <h5 className='text-lg tracking-tighter text-gray-700'>{description}</h5>
      
      <div className='flex items-center justify-between w-full mt-5 p-5'>
          <p className="text-xl text-[oklch(26.3%_0.066_243.157)] font-roboto font-bold">₱{price}</p> 
          <IconButton type="icon" icon={<FaPlus/> } onClick={onAdd} />
      </div>
    </div>

    </div>
  )
}

export default MenuItem
