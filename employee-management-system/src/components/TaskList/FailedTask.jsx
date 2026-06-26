import React from 'react'

const FailedTask = ({data}) => {
  return (
    <div className='p-5 h-full w-[24%] shrink-0 bg-orange-400 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>{data.taskDescription}</p>
            <div className='mt-4'>
                <button className='bg-red-600 text-white  py-1 px-2 text-sm w-full'>Failed Task</button>
            </div>
        </div>
  )
}

export default FailedTask