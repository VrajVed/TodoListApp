import React from 'react'
import { FaGithub } from "react-icons/fa";

const Header = () => {
  return (
    <div className='text-white w-full bg-gray-800 flex justify-between '>
        <div className='text-white text-xl p-2'>
          Todo App
        </div>
        <div className='text-white text-xl p-2'>
              <a href="https://github.com/VrajVed" target="_blank" rel="noopener noreferrer"    >
                <FaGithub />
            </a>
        </div>
    </div>
  )
}

export default Header