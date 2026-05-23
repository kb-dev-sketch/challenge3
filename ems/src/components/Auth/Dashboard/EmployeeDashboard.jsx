import React, { useContext } from 'react';
import Header from '../../other/Header';
import TaskListNumber from '../../other/TaskListNumber';
import TaskList from '../TaskList/TaskList';
import { AuthContext } from '../../../context/AuthProvider';

const EmployeeDashboard=({data,handleLogout})=>{
    return (
        <>
        <div> <Header data={data} handleLogout={handleLogout} /></div>
        <div> <TaskListNumber data={data} /></div>
        <div> <TaskList data={data} /> </div>
        </>
    )
}
export default EmployeeDashboard;