import React from 'react'
import { BsSearch } from "react-icons/bs";

const Search = () => {
  return (
    <div className='search bg-red-600 w-140 h-10 rounded-full px-4 relative border border-red-700 hover:border-red-950'>
        <input type="text" className='w-full h-full text-amber-50 outline-none border-0' placeholder='Search for products...'/>
        <button className='w-11 h-9 rounded-full absolute top-px right-1 z-11 flex items-center justify-center cursor-pointer hover:bg-red-500'>
            <BsSearch size={23} color="white"/>
        </button>

    </div>
  )
}

export default Search