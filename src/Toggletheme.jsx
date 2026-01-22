import React from 'react'

const Toggletheme = ({ isDarkMode, toggleTheme }) => {
  return (
    <div className={`border border-gray-300 p-4 ${isDarkMode ? 'bg-gray-900 text-white border-gray-700' : 'bg-white text-black'}`}>
      <div>
        <button 
          onClick={toggleTheme}
          className={`px-4 py-2 rounded font-black ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-gray-200 text-black'}`}
        >
          {isDarkMode ? 'Light' : 'Dark'}
        </button>
      </div>

      <div className={`font-black text-3xl p-4 ${isDarkMode ? 'bg-black text-white' : 'bg-white text-black'}`}>
        <p className={isDarkMode ? 'text-white' : 'text-black'}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cum eaque corrupti amet eius deserunt officia illum possimus repudiandae laboriosam et incidunt itaque vitae assumenda ratione, sint dicta. Necessitatibus, aliquam ducimus!</p>
      </div>

    </div>
  )
}

export default Toggletheme
