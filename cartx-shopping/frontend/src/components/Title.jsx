import React from 'react'

function Title({text1, text2}) {
  return (
    <div className='inline-flex gap-2 items-center mb-3'>
      <p className='text-gray-200'>{text1} <span className='text-gray-400 font-medium'>{text2}</span></p>
      {/* text after state line */}
      <p className='w-8 sm:w-12 h-[2px] sm:h-[2px] bg-gray-500'></p>
      
    </div>
  )
}

export default Title
