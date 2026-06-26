import React, { useContext } from 'react'
import { useState } from 'react'
import { setLocalStorage } from '../../utils/localStorage'
import { AuthContext } from '../context/AuthProvider'
const Header = (props) => {
 // console.log(data);

 //const [username, setUsername] = useState('')

//  if(!data) {
//   setUsername('Admin')
//  }else{
//   setUsername(data.firstName)
//  }

const logOutUser = () => {
 localStorage.removeItem('loggedInUser')
//  window.location.reload()
props.changeUser('')
//console.log(props.changeUser);


}
  
  return (
    <div className='flex items-end justify-between text-white'>
        <h1 className='text-2xl font-medium text-pink-600'>Hello, <br /> <span className='text-3xl font-semibold text-blue-600'> {props?.data?.firstName}</span></h1>
        <button className='font-medium text-lg bg-red-600 text-white px-5 py-2 rounded-sm hover:bg-red-900' onClick={logOutUser}>Log out</button>
    </div>
  )
}

export default Header