import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import FailedTask from './FailedTask'
import CompleteTask from './CompleteTask'

const TaskList = ({ data }) => {
  // Prevent crash if data or tasks list isn't ready
  if (!data || !data.tasks) {
    return <div className='text-white mt-10'> alert("No task found")</div>
  }
  return (
    <div id='tasklist' className='flex items-center justify-start flex-nowrap gap-5 py-5 h-[55%] w-full  mt-10 overflow-x-auto'>
      {data.tasks.map((elem, idx) => {
        if (elem.newTask) {
          return <NewTask key={idx} data={elem} employee={data} taskIndex={idx}/>
        }
        if (elem.completed) {
          return <CompleteTask key={idx} data={elem} />
        }
         if (elem.active) {
          return <AcceptTask key={idx} data={elem} employee={data} taskIndex={idx} />
        }
         if (elem.failed) {
          return <FailedTask key={idx} data={elem} />
        }
        
        return null;
      })}
    </div>
  )
}

export default TaskList