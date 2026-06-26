import { useContext } from "react"
import {AuthContext} from '../context/AuthProvider'

const AllTask = () => {

    const [userData,setUserData] = useContext(AuthContext)
    
   // console.log(userData);
    
  return (
    <div className='bg-[#1c1c1c] p-5 mt-5 rounded h-60 '>
           <div className="bg-red-400  mb-2  py-2 px-4 flex justify-between rounded">
            <h2 className="text-lg font-medium text-center w-1/5  text-white">Employee Name</h2>
            <h3 className="text-lg font-medium text-center w-1/5  text-white">New Task</h3>
            <h5 className="text-lg font-medium text-center w-1/5  text-white">Active Task</h5>
            <h5 className="text-lg font-medium text-center w-1/5  text-white">Completed</h5>
            <h5 className="text-lg font-medium text-center w-1/5  text-white">Failed</h5>
        </div>
        
        <div className="h-[80%] overflow-auto">
            {userData.map(function(elem,idx){
            return  <div key={idx} className="border-2 border-emerald-500  mb-2  py-2 px-4 flex justify-between rounded">
            <h2 className="text-center text-lg font-medium w-1/5 text-white">{elem.firstName}</h2>
            <h3 className="text-center text-lg font-medium w-1/5 text-blue-600">{elem.taskCount.newTask}</h3>
            <h5 className="text-center text-lg font-medium w-1/5 text-yellow-400">{elem.taskCount.active}</h5>
            <h5 className="text-center text-lg font-medium w-1/5 text-green-600">{elem.taskCount.completed}</h5>
            <h5 className="text-center text-lg font-medium w-1/5  bg-red-600">{elem.taskCount.failed}</h5>

        </div>
        
            
        })}
        </div>
        
       
    </div>
  )
}

export default AllTask