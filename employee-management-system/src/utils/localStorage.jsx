const employees = [
  {
    id: 1,
    firstName: "Rahul",
    email: "e1@gmail.com",
    password: "123",

    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Login Page",
        taskDescription: "Create login form with validation.",
        taskDate: "2026-06-08",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Navbar",
        taskDescription: "Resolve responsive navbar issue.",
        taskDate: "2026-06-05",
        category: "Bug Fix"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Connect frontend with backend API.",
        taskDate: "2026-06-06",
        category: "Backend"
      }
    ]
  },

  {
    id: 2,
    firstName: "Amit",
    email: "e2@gmail.com",
    password: "123",

    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Dashboard",
        taskDescription: "Design admin dashboard UI.",
        taskDate: "2026-06-08",
        category: "UI/UX"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Footer Design",
        taskDescription: "Add responsive footer.",
        taskDate: "2026-06-03",
        category: "Frontend"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Redux Setup",
        taskDescription: "Configure Redux Toolkit.",
        taskDate: "2026-06-07",
        category: "State Management"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Dark Mode",
        taskDescription: "Implement theme switcher.",
        taskDate: "2026-06-04",
        category: "Feature"
      }
    ]
  },

  {
    id: 3,
    firstName: "Priya",
    email: "e3@gmail.com",
    password: "123",

    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "User Profile",
        taskDescription: "Create profile page.",
        taskDate: "2026-06-08",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Image Upload",
        taskDescription: "Implement image upload feature.",
        taskDate: "2026-06-02",
        category: "Feature"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Search Functionality",
        taskDescription: "Add search feature.",
        taskDate: "2026-06-07",
        category: "Development"
      }
    ]
  },

  {
    id: 4,
    firstName: "Vikram",
    email: "e4@gmail.com",
    password: "123",

    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Notification System",
        taskDescription: "Add toast notifications.",
        taskDate: "2026-06-08",
        category: "Feature"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Bug Testing",
        taskDescription: "Test dashboard features.",
        taskDate: "2026-06-06",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Payment Gateway",
        taskDescription: "Integrate payment system.",
        taskDate: "2026-06-05",
        category: "Backend"
      }
    ]
  },

  {
    id: 5,
    firstName: "Sneha",
    email: "e5@gmail.com",
    password: "123",

    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Deploy Project",
        taskDescription: "Deploy application to production.",
        taskDate: "2026-06-08",
        category: "DevOps"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Code Review",
        taskDescription: "Review teammate code.",
        taskDate: "2026-06-04",
        category: "Review"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Documentation",
        taskDescription: "Write project documentation.",
        taskDate: "2026-06-07",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Performance Optimization",
        taskDescription: "Improve app loading speed.",
        taskDate: "2026-06-05",
        category: "Optimization"
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    firstName: "Admin",
    email: "admin@gmail.com",
    password: "123"
  }
]; 

export const  setLocalStorage = () => {
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
   // console.log(employees, admin);
   return {employees,admin}
    
}