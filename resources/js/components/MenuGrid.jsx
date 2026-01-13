import React from 'react'
import MenuItem from './MenuItem';

const MenuGrid = ({onAdd}) => {
        const items = [
        {
            id: 1,
            name: 'Burger Snack',
            price: 200.0,
            image: "/img/shope-1.png",
            description: 'this is sample description of a delicious meal',
        },
        {
            id: 2,
            name: 'Family Pack',
            price: 200.0,
            image: "/img/shope-2.png",
            description: 'this is sample description of a delicious meal',
        },
        {
            id: 3,
            name: 'Combo Burger',
            price: 200.0,
            image: "/img/shope-3.png",
            description: 'this is sample description of a delicious meal',
        },
        {
            id: 4,
            name: 'Biff Burger',
            price: 200.0,
            image: "/img/shope-4.png",
            description: 'this is sample description of a delicious meal',
        },
    ];
  return (
    <div className='grid grid-cols-3 gap-4'>
        {items.map(item => (
            <MenuItem 
            key={item.id} 
            {...item}
            onAdd={() => onAdd(item)}
            />
        ))}     
    </div>
  )
}

export default MenuGrid

