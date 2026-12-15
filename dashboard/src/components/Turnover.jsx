import React from 'react'

function Turnover() {
  return (
    <div className='w-full m-1 rounded-2xl'>
        <div className='relative h-full rounded-2xl bg-linear-to-br from-teal-700 to-teal-950 p-6 text-white'>
            <h1 className='text-xl font-semibold text-teal-50'>
                Reduced <br />
                Turnover 27%
            </h1>

            {/* Progress Chart */}
            <div className='flex items-center justify-center mt-1'>
                <div className='flex h-36 w-36 items-center justify-center rounded-full bg-[conic-gradient(from_290deg,#b9f6ca_0%_27%,#ffffff26_27%_100%)]'>
                    {/* Inner Circle */}
                    <div className='flex h-24 w-24 items-center justify-center rounded-full bg-teal-900'>
                        <span className='text-xl font-medium text-teal-50'>27%</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Turnover
