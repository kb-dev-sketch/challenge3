import React from "react";
import {useState} from 'react';

const Login = ({handleLogin}) => {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  
  const submitHandler=(e)=>{
    e.preventDefault();
    handleLogin(email,password);
    console.log('email:',email);
    console.log("password:",password);
    setEmail("");
    setPassword('');
  }
  return (
    <div className="flex h-screen items-center justify-center ">
      <div className='border-2 border-emerald-600 p-20 rounded-xl'>
        <form 
        onSubmit={(e)=>submitHandler(e)}
        className='flex flex-col items-center justify-center'>
          <input
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
  
          required
            type="email"
            placeholder="enter your email"
            className=" text-white outline-none bg-transparent placeholder:text-grey-400  border-2 border-emerald-600 rounded-full py-4 px-6 text-xl  "
            
          />
          <input
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
            type="password"
            placeholder="enter password"
            className="text-white outline-none bg-transparent placeholder:text-grey-400 border-2 mt-3 border-emerald-600 rounded-full py-4 px-6 text-xl  "
           
          />
          <button className=" mt-4 border-none  bg-emerald-600 rounded-full py-4 px-6 text-xl text-white">
            Log in
          </button>
         
        
        </form>
      </div>
    </div>
  );
};

export default Login;
