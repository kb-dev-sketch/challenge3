import React, { useContext, useEffect, useState } from 'react';
import Login from './components/Auth/Login.jsx';
import EmployeeDashboard from './components/Auth/Dashboard/EmployeeDashboard.jsx';
import AdminDashboard from './components/Auth/Dashboard/AdminDashboard.jsx';
import { AuthContext } from './context/AuthProvider.jsx';
const App = () => {
    const [user, setUser] = useState(null);
    const [loggedInUser, setLoggedInUser] = useState(null);
    const authData = useContext(AuthContext);

    // Auto login after refresh
    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('loggedInUser'));
        if (storedUser) {
            setUser(storedUser.role);
            setLoggedInUser(storedUser.data);
        }
    }, []);

    const handleLogin = (email, password) => {
        if (email === 'admin@company.com' && password === '123') {
            setUser('Admin');
            localStorage.setItem('loggedInUser',
                JSON.stringify({ role: "Admin" })
            );
        }
        else if (authData && authData.Employees) {

            const employee = authData.Employees.find(
                e => e.email === email && e.password === password
            );

            if (employee) {
                setUser('Employee');
                setLoggedInUser(employee);

                localStorage.setItem('loggedInUser',
                    JSON.stringify({
                        role: "Employee",
                        data: employee
                    })
                );
            } else {
                alert("Invalid credentials");
            }
        }
    };
    const handleLogout = () => {
        localStorage.removeItem('loggedInUser');
        setUser(null);
        setLoggedInUser(null);
    }

    return (
        <>
            {!user && <Login handleLogin={handleLogin} />}
            {user === 'Employee' && (
                <EmployeeDashboard data={loggedInUser} handleLogout={handleLogout} />
            )}
            {user === 'Admin' && <AdminDashboard handleLogout={handleLogout} />}
        </>
    );
};

export default App;
