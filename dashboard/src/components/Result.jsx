import { ChevronsUpDown } from 'lucide-react'
import React from 'react'

function Result() {
  return (
    <div className='rounded-xl h-full'>
      {/* Result */}
      <h1 className='text-sm ml-2'>
        Result
      </h1>

      <div className='flex gap-4 ml-2'>
        <div className='border text-center p-0.5 border-gray-200 rounded-md'>
            <p className='text-[7px]'>KEY INDICATOR</p>
            <h1 className='text-[8px]'>Performance</h1>
        </div>
        <div className='border p-2 rounded-2xl border-gray-200'>
            <p className='text-[10px]'>+ Add metric</p>
        </div>
      </div>

      {/* Group */}
      <div className='flex items-center ml-2 w-fit bg-gray-50 mt-1'>
        <p className='text-xs font-light'>Group by: Department</p>
        <ChevronsUpDown size={11}/>
      </div>

      {/* Bar Chart */}
      <div className='relative mt-2 h-17 bottom-0.5'>

        {/* Horizontal grid line */}
        <div className='absolute inset-0 flex flex-col justify-between m-1'>
            <div className='border-t border-gray-200'/>
            <div className='border-t border-gray-200'/>
            <div className='border-t border-gray-200'/>
            <div className='border-t border-gray-200'/>
        </div>

        {/* Bar Container */}
        <div className='relative flex items-end justify-end h-17 gap-2 mr-7'>
            
            {/* Bar 1*/}
            <div className='flex items-end justify-center h-5 w-1/10 bg-linear-to-b from-purple-500 to-pink-500 rounded-t-md mb-1'>
                <span className='text-xs text-white'>35%</span>
            </div>

            {/* Bar 2 */}
            <div className='flex items-end justify-center h-10 w-1/10 bg-linear-to-b from-sky-500 to-indigo-500 rounded-t-md mb-1'>
                <span className='text-xs text-white'>70%</span>
            </div>

            {/* Bar 3 */}
            <div className='flex items-end justify-center h-13 w-1/10 bg-linear-to-b from-cyan-500 to-blue-500 rounded-t-md mb-1'>
                <span className='text-xs text-white'>80%</span>
            </div>

            {/* Bar 4 */}
            <div className='flex items-end justify-center h-16 w-1/10 bg-linear-to-b from-purple-500 to-orange-500 rounded-t-md mb-1'>
                <span className='text-xs text-white'>90%</span>
            </div>

            {/* Bar 5 */}
            <div className='flex items-end justify-center h-12 w-1/10 bg-linear-to-b from-red-500 to-yellow-500 rounded-t-md mb-1'>
                <span className='text-xs text-white'>78%</span>
            </div>
        </div>
      </div>

      {/* Department */}
      <div className='flex justify-center gap-4 mt-0.5'>
        <div className='flex items-center gap-1'>
            <span className='h-1.5 w-1.5 bg-linear-to-b from-purple-500 to-pink-500 rounded-full mt-0.5'></span>
            <p className='text-[10px]'>B.Tech</p>
        </div>
        <div className='flex items-center gap-1'>
            <span className='h-1.5 w-1.5 bg-linear-to-b from-sky-500 to-indigo-500 rounded-full mt-0.5'></span>
            <p className='text-[10px]'>MBA</p>
        </div>
        <div className='flex items-center gap-1'>
            <span className='h-1.5 w-1.5 bg-linear-to-b from-cyan-500 to-blue-500 rounded-full mt-0.5'></span>
            <p className='text-[10px]'>M.Tech</p>
        </div>
        <div className='flex items-center gap-1'>
            <span className='h-1.5 w-1.5 bg-linear-to-b from-purple-500 to-orange-500 rounded-full mt-0.5'></span>
            <p className='text-[10px]'>B.Com</p>
        </div>
        <div className='flex items-center gap-1'>
            <span className='h-1.5 w-1.5 bg-linear-to-b from-red-500 to-yellow-500 rounded-full mt-0.5'></span>
            <p className='text-[10px]'>M.Com</p>
        </div>
      </div>
    </div>
  )
}

export default Result
