import React from "react";

const CreateTask = () => {
  const [taskTitle, setTaskTitle] = React.useState("");
  const [taskdate, setTaskDate] = React.useState("");
  const [assignTo, setAssignTo] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [taskDescription, setTaskDescription] = React.useState("");
  const [newTask,setNewTask]=React.useState({});

const submitHandler=(e)=>{
  e.preventDefault();
const taskObj={taskTitle,taskdate,assignTo,category,taskDescription,active:false,newTask:true,failed:false,completed:false };
setNewTask(taskObj);
 const data=JSON.parse(localStorage.getItem("Employees"));

 data.forEach(function(elem)
  {
  if(assignTo.trim().toLowerCase() === elem.name.trim().toLowerCase())
{
    elem.tasks.push(taskObj);
    localStorage.setItem("Employees",JSON.stringify(data));
    console.log("Employees:", data);
console.log("assignTo:", assignTo);

  }
});
setTaskDate('');
setTaskDescription('');
setAssignTo('');
setCategory('');
setTaskTitle('');
}
  return (
       
      <div className="w-full bg-[#1a1a1a]  p-6 flex gap-6">
  <form onSubmit={(e)=>{
    submitHandler(e);
  }} className="flex gap-6 w-full">

        <div className="w-[420px] space-y-4">
          <div>
            <label className="text-gray-300 text-sm">Task Title</label>
            <input 
            value={taskTitle}
            onChange={(e)=>{
              setTaskTitle(e.target.value);
            }}
            
            className="w-full p-2 bg-[#2a2a2a] text-white rounded border border-gray-600" />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Date</label>
            <input 
            value={taskdate}
            onChange={(e)=>{
              setTaskDate(e.target.value);
            }}
            type="date" className="w-full p-2 bg-[#2a2a2a] text-white rounded border border-gray-600" />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Assign to</label>
            <input 
            value={assignTo}
            onChange={(e)=>{
              setAssignTo(e.target.value);
            }}
            className="w-full p-2 bg-[#2a2a2a] text-white rounded border border-gray-600" />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Category</label>
            <input 
            value={category}
            onChange={(e)=>{
              setCategory(e.target.value);
            }}
            className="w-full p-2 bg-[#2a2a2a] text-white rounded border border-gray-600" />
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <label className="text-gray-300 text-sm mb-1">
            Description
          </label>
          <textarea 
            value={taskDescription}
            onChange={(e)=>{
              setTaskDescription(e.target.value);
            }}
            className="w-full flex-1 p-3 bg-[#2a2a2a] text-white rounded border border-gray-600 resize-none"
          />
          

          <button type="submit" className="mt-4 bg-[#7ec79a] py-2 rounded font-semibold">
            Create Task
          </button>
        </div>
        </form>
      </div>
    
  );
};


export default CreateTask;

