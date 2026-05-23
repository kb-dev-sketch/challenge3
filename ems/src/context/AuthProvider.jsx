import React,{createContext,useState,useEffect} from "react";
import { getlocalStorage } from "../utils/localStorage.jsx";
export const AuthContext=createContext();
const AuthProvider=({children})=>{
    const [userData,setUserData]=useState(null);
  useEffect(()=>{
    const {Employees,Admin}=getlocalStorage();
    setUserData({Employees,Admin});
  },[])
    return(

        <AuthContext.Provider value={userData}>
            {children}
        </AuthContext.Provider>
    
    )
};    
export default AuthProvider;