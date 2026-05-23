import React from 'react';
const Header=({data, handleLogout})=>{

    return(

        <div  className="flex items-end justify-between text-white bg-black-900" >
           <h1 className='text-2xl font-medium'>  Hello <br /> <span className="text-3xl">  {data?.name} </span> </h1> 
           <button onClick={handleLogout} className ="bg-red-600 text-lg font-medium px-5 py-2 rounded-md"> Log out</button>
        </div>
    )
}
export default Header;