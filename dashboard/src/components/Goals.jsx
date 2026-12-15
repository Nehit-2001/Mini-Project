import React from 'react'
import { ArrowUp, KeyRound, Target, UserRound } from 'lucide-react'
function Goals() {
  return (
    <div className='w-full rounded-2xl border border-gray-200 bg-white'>
      <h1 className='text-xl font-semibold ml-2'>Goals</h1>

      {/* Main Goals */}
      <div className='flex items-center gap-3 bg-gray-50 border border-gray-200 p-2 rounded-full font-semibold m-1.5'>
        <Target size={18}/>

        <h2 className='flex-1 text-xs text-gray-400'>
            Increase International Revenue
        </h2>

        <div className='flex h-8 w-8 items-center justify-center rounded-full bg-gray-200'>
            <UserRound size={18}/>
        </div>
      </div>

      {/* Sub Goals */}
      <div className='relative ml-5 mt-5 space-y-4 pl-10 h-50'>
        <ArrowUp size={19} className='absolute -left-3 -top-3 text-gray-400'/>

        {/* verticle line */}
        <div className='absolute -left-1 top-0 bottom-9 border-l-2 border-gray-400'/>

        {/* First Goal */}
        <div className='relative flex h-12 w-55 top-2 right-2 items-center rounded-xl bg-gray-50 border border-gray-200'>
            
            
            <div className='absolute rounded-bl-xl w-6 -left-9 top-0 h-6 border-b-2 border-l-2 border-gray-400'/>

            <div className='flex justify-between items-center gap-0 ml-1'>
            <KeyRound size={14} className='shrink-0 text-gray-400 left-2 mr-1'/>

            <p className='flex-1 text-xs text-gray-400'>
                Increase Sales in DKJ by 12%
            </p>

            <span className='bg-blue-500 ml-2 text-xs text-white font-semibold rounded-full p-1'>
                MA
            </span>
            </div>
            
        </div>

        {/* Second Goal */}
        <div className='relative flex h-12 w-55 top-2 right-2 items-center rounded-xl bg-gray-50 border border-gray-200'>
            
            
            <div className='absolute rounded-bl-xl w-6 -left-9 top-0 h-6 border-b-2 border-l-2 border-gray-400'/>

            <div className='flex justify-between items-center gap-0 ml-1'>
            <KeyRound size={14} className='shrink-0 text-gray-400 left-2 mr-1'/>

            <p className='flex-1 text-xs text-gray-400'>
                Complete EMEA Sales 
                Training
            </p>

            <span className='bg-blue-500 ml-2 text-xs text-white font-semibold rounded-full p-1'>
                AO
            </span>
            </div>

        </div>

        {/* Third Goal */}
        <div className='relative flex h-12 w-55 top-2 right-2 items-center rounded-xl bg-gray-50 border border-gray-200'>
            
            
            <div className='absolute rounded-bl-xl w-6 -left-9 top-0 h-6 border-b-2 border-l-2 border-gray-400'/>

            <div className='flex justify-between items-center gap-0 ml-1'>
            <KeyRound size={14} className='shrink-0 text-gray-400 left-2 mr-1'/>

            <p className='flex-1 text-xs text-gray-400'>
                Complete Pricing Strateg
            </p>

            <span className='bg-blue-500 ml-2 text-xs text-white font-semibold rounded-full p-1'>
                MN
            </span>
            </div>

        </div>
        
      </div>
    </div>
  )
}

export default Goals
