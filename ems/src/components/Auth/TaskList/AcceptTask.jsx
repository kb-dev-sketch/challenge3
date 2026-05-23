import React from 'react';
const AcceptTask=({data})=>{
    return(
        
       <div className=' flex-shrink-0 h-full w-[300px] bg-red-400 rounded-xl'>  
        <div className='flex justify-between items-center ml-5 mt-5' >
            <h3 className='bg-red-600 px-3 py-1 rounded'> {data?.category}</h3>
                    <h4 className='text-sm mr-5'> {data?.date}</h4>
        </div>
                    <h2 className="mt-5 text-2xl font-semibold text-center"> {data?.title}</h2>
                    <h4 className="text-center"> {data?.description}</h4>
                    
<div className='flex justify-between mt-4'>
    <button className='bg-green-500 py-1 px-2 text-sm'>Mark as Completed</button>
    <button className='bg-red-500 py-1 px-2 text-sm'>Mark as Failed</button>
</div>
         </div>
    );
}
export default AcceptTask;