import React from 'react'

function Banner() {
  return (
    <div className='h-[20vh] md:h-[80vh] bg-cover bg-center flex items-end' style={{backgroundImage:`url(https://i.pinimg.com/originals/29/7d/e0/297de0761b0c756266d74ca50d03cc1d.jpg)`}}>


{/*bg-blue-900 → Background color is blue from Tailwind's color palette at shade 900 (which is a very dark blue).

/60 → Adds 60% opacity to that background color.

So instead of a solid blue-900, it’s slightly transparent.
For example:

bg-blue-900 → fully solid dark blue.

bg-blue-900/60 → same dark blue but with 40% see-through.*/}

      <div className='text-white text-xl w-full text-center bg-blue-900/60 p-4 font-serif'>Avengers</div>
    </div>
  )
}

export default Banner

