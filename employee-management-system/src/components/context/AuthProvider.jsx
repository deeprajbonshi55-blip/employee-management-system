import { createContext, useState } from "react"
import { getLocalStorage, setLocalStorage } from "../../utils/localStorage"
import { useEffect } from "react"

export const AuthContext = createContext()

const AuthProvider = ({children}) => {

  const [userData, setUserData] = useState(null)

 // const data = getLocalStorage()
 //console.log(data.employees);
 
  //  useEffect(() => {
  //     setLocalStorage()
  //     const {employees} = getLocalStorage()
  //     setUserData(employees)
  //  }, [])

  useEffect(() => {
  const data = getLocalStorage()
  if (!data.employees) {
    setLocalStorage()
  }
  const { employees } = getLocalStorage()
  setUserData(employees)
}, [])

  return (
    <div>
      <AuthContext.Provider value={[userData,setUserData]}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider