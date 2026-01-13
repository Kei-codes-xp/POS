import React from 'react'
import {FaPlus } from "react-icons/fa";
import IconButton from './IconButton'

const MenuItem = ({name, price, image, description, onAdd}) => {
  return (
    <div className="relative border-2 border-sky-300 border-solid rounded-lg p-3 text-center bg-[oklch(97.9%_0.013_255.508)] mt-20">
    <img
        src={image}
        alt={name}
        className=" h-40 object-cover mx-auto -mt-20"
    />
    <h4 className="mt-4 font-semibold text-lg">{name}</h4>
    <h5>{description}</h5>

    <div className='flex items-center justify-between w-full'>
        <p className="text-xl text-[oklch(26.3%_0.066_243.157)] font-bold">₱{price}</p> 
        <IconButton type="icon" icon={<FaPlus/> } onClick={onAdd} />

    </div>
    </div>
  )
}

export default MenuItem
