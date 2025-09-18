import { Command } from 'cmdk'
import React from 'react'
import { useState } from 'react'
import {FiSearch, FiCommand} from 'react-icons/fi'
import { CommandMenu } from '../CommandMenu/CommandMenu'

const Search = () => {
      const [open, setOpen] = useState(false)
  return (
    <>
      
    <div className='bg-stone-100 mb-4 relative rounded flex items-center px-2 py-1.5 text-sm'>
        <FiSearch className=' text-stone-500 mr-2'/>
        <input  onFocus={(e) => {
            e.target.blur();
            setOpen(true);
          }} type="text" placeholder='Search...' className='bg-transparent placeholder:text-stone-500 focus:outline-none'/>
        <span className="absolute right-1.5 bg-stone-50 rounded p-1 flex gap-0.5 shadow-xl">
            <FiCommand className=' text-stone-500'/>
        </span>
        
    </div>
     <CommandMenu open={open} setOpen={setOpen} />
   </>
   
  );
}

export default Search
