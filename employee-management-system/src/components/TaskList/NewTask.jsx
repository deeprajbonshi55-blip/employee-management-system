import React from 'react'
import { useContext } from 'react';
import { AuthContext } from '../context/AuthProvider';

const NewTask = ({data, employee, taskIndex}) => {
   const [userData, setUserData] = useContext(AuthContext)
    console.log("Data:", data);

      const OnActiveTask = () => {
        const updatedEmployees = userData.map((emp) => {
            if(emp.id === employee.id) {
            const updatedTasks = [...emp.tasks]
            console.log(updatedTasks[taskIndex])
                updatedTasks[taskIndex] = {
                    ...updatedTasks[taskIndex],
                    active: true,
                    completed: false,
                    failed: false,
                    newTask: false
                }
                const updatedTaskCount = {
                    ...emp.taskCount,
                    newTask: emp.taskCount.newTask - 1,
                    active: emp.taskCount.active + 1
                }
                console.log(updatedTasks[taskIndex])             
                 return {...emp, tasks: updatedTasks, taskCount: updatedTaskCount}               
            }
            return emp 
        })
          setUserData(updatedEmployees)
        localStorage.setItem("employees", JSON.stringify(updatedEmployees))
      
    }

   
    
    
  return (
    <div className='p-5 h-full  shrink-0  bg-red-400 rounded-xl w-[24%]'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>{data.taskDescription}</p>

            <div className='mt-4'>
                <button className='bg-red-600 text-white py-1 px-3 text-sm w-full'>New Task</button>
    
            </div>
            <div>
                 <button onClick={OnActiveTask}  className='bg-green-600 text-white  py-1 px-2 text-sm mt-5 w-full hover:bg-green-900'>Mark as Active Task</button>
            </div>
        </div>
  )
}

export default NewTask

