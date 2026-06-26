import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider';
import NewTask from './NewTask';

const AcceptTask = ({data, employee, taskIndex}) => {
  //  console.log(data);
    const [userData, setUserData] = useContext(AuthContext)
    console.log(employee);
    console.log(userData);
    
     const completeTask = () => {
        const updatedEmployees = userData.map((emp) => {
            if(emp.id === employee.id) {
            const updatedTasks = [...emp.tasks]
            console.log(updatedTasks[taskIndex])
                updatedTasks[taskIndex] = {
                    ...updatedTasks[taskIndex],
                    active: false,
                    completed: true,
                    failed: false,
                    newTask: false
                }
                const updatedTaskCount = {
                    ...emp.taskCount,
                    active: emp.taskCount.active - 1,
                    completed: emp.taskCount.completed + 1
                }
                console.log(updatedTasks[taskIndex])             
                 return {...emp, tasks: updatedTasks, taskCount: updatedTaskCount}               
            }
            return emp 
        })
          setUserData(updatedEmployees)
        localStorage.setItem("employees", JSON.stringify(updatedEmployees))
      
    }
    const failedTask = () => {
        const updatedEmployees = userData.map((emp) => {
            if(emp.id === employee.id) {
            const updatedTasks = [...emp.tasks]
            console.log(updatedTasks[taskIndex])
                updatedTasks[taskIndex] = {
                    ...updatedTasks[taskIndex],
                    active: false,
                    completed: false,
                    failed: true,
                    newTask: false
                }
                const updateTaskCount = {
                    ...emp.taskCount,
                    active: emp.taskCount.active - 1,
                    failed: emp.taskCount.failed + 1
                }
                console.log(updatedTasks[taskIndex])             
                return {...emp, tasks: updatedTasks, taskCount: updateTaskCount}               
            }
            return emp 
        })
        setUserData(updatedEmployees)
        localStorage.setItem("employees",JSON.stringify(updatedEmployees))
    }
  return (
    <div className='p-5 h-full w-[24%] shrink-0 bg-blue-400 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>{data.taskDescription}</p>

            <div className='flex justify-between mt-4'>
                <button onClick={completeTask}
                className='bg-green-500 py-1 px-2 text-sm text-white hover:bg-green-900'>Mark as Completed</button>
                <button onClick={failedTask} className='bg-red-500 py-1 px-2 text-sm text-white hover:bg-red-900'>Mark as Failed</button>
            </div>
        </div>
  )
}

export default AcceptTask