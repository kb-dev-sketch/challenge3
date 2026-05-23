localStorage.clear();
export const Employees = [
  {
    id: 101,
    name: "Bhanu pratap",
    email: "employee1@company.com",
    password: "123",
    taskCounts: { newTask: 1, Completed: 1, Accepted: 1, Failed: 1 },
    tasks: [
      { taskNumber: 1, active: true, newTask: true, failed: false, title: "Design Login Page", description: "Create UI for login screen", category: "Design", date: "2026-02-01" },
      { taskNumber: 2, active: false, newTask: false, failed: false, title: "Fix Navbar Bug", description: "Resolve alignment issue in navbar", category: "Bug Fix", date: "2026-01-25" },
      { taskNumber: 3, active: false, newTask: false, failed: true, title: "API Integration", description: "Integrate task API", category: "Development", date: "2026-01-20" }
    ]
  },

  {
    id: 102,
    name: "Vivek baghel",
    email: "employee2@company.com",
    password: "123",
    taskCounts: { newTask: 1, Completed: 0, Accepted: 1, Failed: 1 },
    tasks: [
      { taskNumber: 1, active: true, newTask: false, failed: false, title: "Dashboard UI", description: "Build admin dashboard layout", category: "Design", date: "2026-02-03" },
      { taskNumber: 2, active: false, newTask: false, failed: true, title: "Form Validation", description: "Add validation to signup form", category: "Development", date: "2026-01-22" },
      { taskNumber: 3, active: false, newTask: true, failed: false, title: "Profile Page", description: "Create employee profile page", category: "Development", date: "2026-02-05" }
    ]
  },

  {
    id: 103,
    name: "Kapil sharma",
    email: "employee3@company.com",
    password: "123",
    taskCounts: { newTask: 1, Completed: 1, Accepted: 1, Failed: 1 },
    tasks: [
      { taskNumber: 1, active: true, newTask: true, failed: false, title: "Task CRUD", description: "Create task add/edit/delete logic", category: "Backend", date: "2026-02-02" },
      { taskNumber: 2, active: false, newTask: false, failed: false, title: "Bug Fixing", description: "Fix reported UI bugs", category: "Bug Fix", date: "2026-01-26" },
      { taskNumber: 3, active: false, newTask: false, failed: true, title: "Performance Optimization", description: "Improve page load speed", category: "Optimization", date: "2026-01-18" }
    ]
  },

  {
    id: 104,
    name: "Priyam Dubey",
    email: "employee4@company.com",
    password: "123",
    taskCounts: { newTask: 1, Completed: 1, Accepted: 1, Failed: 0 },
    tasks: [
      { taskNumber: 1, active: true, newTask: false, failed: false, title: "Write Unit Tests", description: "Add unit tests for components", category: "Testing", date: "2026-02-04" },
      { taskNumber: 2, active: false, newTask: true, failed: false, title: "Dark Mode", description: "Implement dark mode toggle", category: "UI", date: "2026-02-06" },
      { taskNumber: 3, active: false, newTask: false, failed: false, title: "Code Refactor", description: "Refactor old components", category: "Refactor", date: "2026-01-28" }
    ]
  },

  {
    id: 105,
    name: "sohil khan",
    email: "employee5@company.com",
    password: "123",
    taskCounts: { newTask: 1, Completed: 1, Accepted: 1, Failed: 1 },
    tasks: [
      { taskNumber: 1, active: true, newTask: true, failed: false, title: "Notifications", description: "Add task notification system", category: "Feature", date: "2026-02-07" },
      { taskNumber: 2, active: false, newTask: false, failed: true, title: "Deployment", description: "Deploy app to server", category: "DevOps", date: "2026-01-21" },
      { taskNumber: 3, active: false, newTask: false, failed: false, title: "Documentation", description: "Write project documentation", category: "Documentation", date: "2026-01-30" }
    ]
  }
];
export const Admin = [
  {
    id: 1,
    name: "karan",
    email: "admin@company.com",
    password: "123"
  }
];
export const setlocalStorage=()=>{ 
  localStorage.setItem("Employees",JSON.stringify(Employees) 
); localStorage.setItem("Admin",JSON.stringify(Admin)); 
} 
export const getlocalStorage=()=>{
   const Employees=JSON.parse(localStorage.getItem("Employees"));
    const Admin=JSON.parse(localStorage.getItem("Admin")); 
    return {Employees,Admin}; }