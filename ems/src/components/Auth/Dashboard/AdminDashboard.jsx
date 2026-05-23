import React from "react";
import Header from "../../other/Header";
import CreateTask from "../../other/CreateTask";
import AllTask from "../../other/AllTask";

const AdminDashboard = ({ handleLogout }) => {
  return (
    <>
      <Header handleLogout={handleLogout} />

     <CreateTask />
     <AllTask />
    </>
  );
};

export default AdminDashboard;
