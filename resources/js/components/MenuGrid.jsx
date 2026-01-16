import React, { useEffect, useState } from 'react'
import MenuItem from './MenuItem';

const MenuGrid = ({onAdd, selectedCategory, query }) => {
    const [items, setItems] = useState([]); 
    const [loading, setLoading] = useState(true);
    

    useEffect(()=> {
        fetch("http://127.0.0.1:8001/api/products")
        .then(res=>res.json())
        .then(data => {
            setItems(data);
            setLoading(false);
        })
        .catch(err => {
            console.error(err);
            setLoading(false);
        })
    },[])

    const filteredItems = items.filter(item => {
        const matchesCategory = 
        selectedCategory === "all" ||
        item.category === selectedCategory;

        const matchesSearch = item.name.toLowerCase().includes(query.toLowerCase());
        return matchesCategory && matchesSearch;

    })
    

  return (
    <div className='grid grid-cols-4 gap-4'>
        {filteredItems.map(item => (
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

