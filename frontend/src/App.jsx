// import { useState, useEffect } from "react";
// import EmployeeList from "./components/EmployeeList";
// import AddEmployeeModal from "./components/AddEmployeeModal";
// import { getEmployees } from "./api";

// export default function App() {
//   const [employees, setEmployees] = useState([]);
//   const [showModal, setShowModal] = useState(false);

//   const loadEmployees = async () => {
//     try {
//       console.log("Loading employees...");
//       const data = await getEmployees();
//       console.log("Employees data:", data);
//       setEmployees(data);
//     } catch (error) {
//       console.error("Error loading employees:", error);
//       setEmployees([]);
//     }
//   };

//   useEffect(() => {
//     const fetchEmployees = async () => {
//       await loadEmployees();
//     };
//     fetchEmployees();
//   }, []);

//   return (
//     <div className="p-6 max-w-4xl mx-auto">
//       <h1 className="text-2xl font-bold mb-4">Employee Management</h1>

//       <button
//         onClick={() => setShowModal(true)}
//         className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
//       >
//         + Add Employee
//       </button>

//       <EmployeeList employees={employees} />

//       {showModal && (
//         <AddEmployeeModal
//           onClose={() => setShowModal(false)}
//           refresh={loadEmployees}
//         />
//       )}
//     </div>
//   );
// }
// import { useState, useEffect } from "react";
// import { FiUsers, FiCalendar, FiUser } from "react-icons/fi";

// export default function EmployeesPage() {
//   const [employees, setEmployees] = useState([]);

//   useEffect(() => {
//     // Simulating empty data load
//     setEmployees([]);
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Top Navigation */}
//       <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
//         <div className="flex items-center gap-8">
//           <h1 className="font-bold text-xl text-blue-600">X-TRACK</h1>

//           <nav className="flex gap-6 text-gray-600">
//             <button className="font-medium text-blue-600">Dashboard</button>
//             <button className="font-medium text-blue-600 border-b-2 border-blue-600">
//               Employees
//             </button>
//             <button>Attendance</button>
//             <button>Reports</button>
//             <button>Holidays</button>
//             <button>Leave</button>
//           </nav>
//         </div>

//         <div className="flex items-center gap-2">
//           <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center">
//             SA
//           </div>
//           <div>
//             <p className="font-semibold">Super Admin</p>
//             <p className="text-sm text-gray-500">Admin</p>
//           </div>
//         </div>
//       </header>

//       <div className="max-w-6xl mx-auto px-6 py-6">
//         <h2 className="text-2xl font-bold">Employee Management</h2>
//         <p className="text-gray-500 mb-6">
//           Manage employee profiles and organizational structure
//         </p>

//         {/* Metrics Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//           <MetricCard icon={<FiUsers />} label="Total Employees" value="0" />
//           <MetricCard
//             icon={<FiUsers />}
//             label="Active"
//             value="0"
//             badge="Active"
//           />
//           <MetricCard icon={<FiCalendar />} label="Departments" value="0" />
//           <MetricCard icon={<FiUser />} label="Managers" value="0" badge="Manager"/>
//         </div>

//         {/* Search + Filters */}
//         <div className="flex flex-wrap items-center gap-3 mb-6">
//           <input
//             className="flex-1 border rounded-lg px-3 py-2 bg-white"
//             placeholder="Search employees..."
//           />

//           <select className="border px-3 py-2 rounded-lg">
//             <option>All Departments</option>
//           </select>

//           <select className="border px-3 py-2 rounded-lg">
//             <option>All Roles</option>
//           </select>

//           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//             + Add Employee
//           </button>
//         </div>

//         {/* Employee Table */}
//         <div className="bg-white shadow rounded-lg overflow-hidden">
//           <table className="min-w-full">
//             <thead className="bg-gray-100 text-left">
//               <tr>
//                 <Th>Employee</Th>
//                 <Th>Department</Th>
//                 <Th>Role</Th>
//                 <Th>Joining Date</Th>
//                 <Th>Status</Th>
//                 <Th>Actions</Th>
//               </tr>
//             </thead>

//             <tbody>
//               {employees.length === 0 ? (
//                 <tr>
//                   <td colSpan="6" className="py-16 text-center text-gray-500">
//                     <div className="flex flex-col items-center gap-3">
//                       <FiUsers className="text-4xl text-gray-400" />
//                       <p>No employees found</p>
//                       <button className="border px-4 py-2 rounded-lg hover:bg-gray-50">
//                         Add your first employee
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ) : (
//                 employees.map((emp) => <EmployeeRow key={emp.id} {...emp} />)
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// function MetricCard({ icon, label, value, badge }) {
//   return (
//     <div className="bg-white p-4 rounded-lg border flex items-center gap-4">
//       <div className="text-2xl text-gray-600">{icon}</div>
//       <div>
//         <p className="text-gray-500">{label}</p>
//         <p className="text-xl font-semibold">{value}</p>
//         {badge && (
//           <span className="text-green-600 text-sm font-medium">{badge}</span>
//         )}
//       </div>
//     </div>
//   );
// }

// function Th({ children }) {
//   return (
//     <th className="px-4 py-3 text-sm font-medium text-gray-600">{children}</th>
//   );
// }

// function EmployeeRow({ name, dept, role, date, status }) {
//   return (
//     <tr className="border-b">
//       <td className="px-4 py-3">{name}</td>
//       <td className="px-4 py-3">{dept}</td>
//       <td className="px-4 py-3">{role}</td>
//       <td className="px-4 py-3">{date}</td>
//       <td className="px-4 py-3">{status}</td>
//       <td className="px-4 py-3">...</td>
//     </tr>
//   );
// }

// perfect code ...................................................................
// import { useState, useEffect } from "react";
// import { FiUsers, FiCalendar, FiUser } from "react-icons/fi";
// import AddEmployeeModal from "./components/AddEmployeeModal";
// import { getEmployees } from "./api";

// export default function EmployeesPage() {
//   const [employees, setEmployees] = useState([]);
//   const [showModal, setShowModal] = useState(false);

//   // Load employees
//   const loadEmployees = async () => {
//     try {
//       const data = await getEmployees();
//       setEmployees(data || []);
//     } catch (err) {
//       console.error(err);
//       setEmployees([]);
//     }
//   };

//   useEffect(() => {
//     const fetchEmployees = async () => {
//       await loadEmployees();
//     };
//     fetchEmployees();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-50">
//   <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
//          <div className="flex items-center gap-8">
//            <h1 className="font-bold text-xl text-blue-600">X-TRACK</h1>

//            <nav className="flex gap-6 text-gray-600">
//              <button className="font-medium text-blue-600">Dashboard</button>
//              <button className="font-medium text-blue-600 border-b-2 border-blue-600">
//                Employees
//              </button>
//              <button>Attendance</button>
//              <button>Reports</button>
//              <button>Holidays</button>
//              <button>Leave</button>
//            </nav>
//          </div>

//          <div className="flex items-center gap-2">
//            <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center">
//              SA
//            </div>
//            <div>
//              <p className="font-semibold">Super Admin</p>
//              <p className="text-sm text-gray-500">Admin</p>
//            </div>
//          </div>
//        </header>
//       {/* PAGE CONTENT */}
//       <div className="max-w-6xl mx-auto px-6 py-6">
//         <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-bold">Employee Management
//            <p className="text-gray-500 mb-6">
//           Manage employee profiles and organizational structure
//         </p>
//         </h2>
//           <button
//             onClick={() => setShowModal(true)}
//             className="bg-blue-600 text-white px-4 w-[200px] h-[50px] rounded-lg"
//           >
//             + Add Employee
//           </button>
//         </div>

//         {/* Metrics Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//           <MetricCard icon={<FiUsers />} label="Total Employees" value={employees.length} />
//           <MetricCard
//             icon={<FiUsers />}
//             label="Active"
//             value={employees.filter((e) => e.status === "Active").length}
//             badge="Active"
//           />
//           <MetricCard icon={<FiCalendar />} label="Departments" value={"0"} />
//           <MetricCard icon={<FiUser />} label="Managers" value={"0"} badge="Manager" />
//         </div>

//         {/* Search + Filters */}
//         <div className="flex flex-wrap items-center gap-3 mb-6">
//           <input
//             className="flex-1 border rounded-lg px-3 py-2 bg-white"
//             placeholder="Search employees..."
//           />

//           <select className="border px-3 py-2 rounded-lg">
//             <option>All Departments</option>
//           </select>

//           <select className="border px-3 py-2 rounded-lg">
//             <option>All Roles</option>
//           </select>

//           {/* ADD EMPLOYEE BUTTON → opens modal
//           <button
//             onClick={() => setShowModal(true)}
//             className="bg-blue-600 text-white px-4 py-2 rounded-lg"
//           >
//             + Add Employee
//           </button> */}
//         </div>

//         {/* EMPLOYEE TABLE */}
//         <div className="bg-white shadow rounded-lg overflow-hidden">
//           <table className="min-w-full">
//             <thead className="bg-gray-100 text-left">
//               <tr>
//                 <Th>Employee</Th>
//                 <Th>Department</Th>
//                 <Th>Role</Th>
//                 <Th>Joining Date</Th>
//                 <Th>Status</Th>
//                 <Th>Actions</Th>
//               </tr>
//             </thead>

//             <tbody>
//               {employees.length === 0 ? (
//                 <tr>
//                   <td colSpan="6" className="py-16 text-center text-gray-500">
//                     <div className="flex flex-col items-center gap-3">
//                       <FiUsers className="text-4xl text-gray-400" />
//                       <p>No employees found</p>
//                       <button
//                         className="border px-4 py-2 rounded-lg hover:bg-gray-50"
//                         onClick={() => setShowModal(true)}
//                       >
//                         Add your first employee
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ) : (
//                 employees.map((emp) => (
//                   <EmployeeRow key={emp._id} {...emp} />
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* ADD EMPLOYEE MODAL (connected) */}
//       {showModal && (
//         <AddEmployeeModal
//           onClose={() => setShowModal(false)}
//           refresh={loadEmployees}
//         />
//       )}
//     </div>
//   );
// }

// /* --- COMPONENTS --- */
// function MetricCard({ icon, label, value, badge }) {
//   return (
//     <div className="bg-white p-4 rounded-lg border flex items-center gap-4">
//       <div className="text-2xl text-gray-600">{icon}</div>
//       <div>
//         <p className="text-gray-500">{label}</p>
//         <p className="text-xl font-semibold">{value}</p>
//         {badge && (
//           <span className="text-green-600 text-sm font-medium">{badge}</span>
//         )}
//       </div>
//     </div>
//   );
// }

// function Th({ children }) {
//   return (
//     <th className="px-4 py-3 text-sm font-medium text-gray-600">
//       {children}
//     </th>
//   );
// }

// function EmployeeRow({ fullName, department, role, joiningDate, status }) {
//   return (
//     <tr className="border-b">
//       <td className="px-4 py-3">{fullName}</td>
//       <td className="px-4 py-3">{department}</td>
//       <td className="px-4 py-3">{role}</td>
//       <td className="px-4 py-3">{joiningDate}</td>
//       <td className="px-4 py-3">{status}</td>
//       <td className="px-4 py-3">...</td>
//     </tr>
//   );
// }


// import { useState, useEffect } from "react";
// import { FiUsers, FiCalendar, FiUser, FiEdit, FiTrash } from "react-icons/fi";
// import AddEmployeeModal from "./components/AddEmployeeModal";
// import { getEmployees } from "./api";

// export default function EmployeesPage() {
//   const [employees, setEmployees] = useState([]);
//   const [showModal, setShowModal] = useState(false);

//   // Load employees
//   const loadEmployees = async () => {
//     try {
//       const data = await getEmployees();
//       setEmployees(data || []);
//     } catch (err) {
//       console.error(err);
//       setEmployees([]);
//     }
//   };

//   useEffect(() => {
//     const fetchEmployees = async () => {
//       await loadEmployees();
//     };
//     fetchEmployees();
//   }, []);

//   // ---------- EDIT ----------
//   const handleEdit = (id) => {
//     console.log("EDIT EMPLOYEE:", id);
//     // Later: open edit modal
//   };

//   // ---------- DELETE ----------
//   const handleDelete = (id) => {
//     console.log("DELETE EMPLOYEE:", id);
//     // Later: add delete confirmation modal
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
//         <div className="flex items-center gap-8">
//           <h1 className="font-bold text-xl text-blue-600">X-TRACK</h1>

//           <nav className="flex gap-6 text-gray-600">
//             <button className="font-medium text-blue-600">Dashboard</button>
//             <button className="font-medium text-blue-600 border-b-2 border-blue-600">
//               Employees
//             </button>
//             <button>Attendance</button>
//             <button>Reports</button>
//             <button>Holidays</button>
//             <button>Leave</button>
//           </nav>
//         </div>

//         <div className="flex items-center gap-2">
//           <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center">
//             SA
//           </div>
//           <div>
//             <p className="font-semibold">Super Admin</p>
//             <p className="text-sm text-gray-500">Admin</p>
//           </div>
//         </div>
//       </header>

//       {/* PAGE CONTENT */}
//       <div className="max-w-6xl mx-auto px-6 py-6">
//         <div className="flex justify-between items-center">
//           <h2 className="text-2xl font-bold">
//             Employee Management
//             <p className="text-gray-500 mb-6">
//               Manage employee profiles and organizational structure
//             </p>
//           </h2>

//           <button
//             onClick={() => setShowModal(true)}
//             className="bg-blue-600 text-white px-4 w-[200px] h-[50px] rounded-lg"
//           >
//             + Add Employee
//           </button>
//         </div>

//         {/* Metrics Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//           <MetricCard
//             icon={<FiUsers />}
//             label="Total Employees"
//             value={employees.length}
//           />
//           <MetricCard
//             icon={<FiUsers />}
//             label="Active"
//             value={employees.filter((e) => e.status === "Active").length}
//             badge="Active"
//           />
//           <MetricCard icon={<FiCalendar />} label="Departments" value={"0"} />
//           <MetricCard icon={<FiUser />} label="Managers" value={"0"} badge="Manager" />
//         </div>

//         {/* Search + Filters */}
//         <div className="flex flex-wrap items-center gap-3 mb-6">
//           <input
//             className="flex-1 border rounded-lg px-3 py-2 bg-white"
//             placeholder="Search employees..."
//           />

//           <select className="border px-3 py-2 rounded-lg">
//             <option>All Departments</option>
//           </select>

//           <select className="border px-3 py-2 rounded-lg">
//             <option>All Roles</option>
//           </select>
//         </div>

//         {/* EMPLOYEE TABLE */}
//         <div className="bg-white shadow rounded-lg overflow-hidden">
//           <table className="min-w-full">
//             <thead className="bg-gray-100 text-left">
//               <tr>
//                 <Th>Employee</Th>
//                 <Th>Department</Th>
//                 <Th>Role</Th>
//                 <Th>Joining Date</Th>
//                 <Th>Status</Th>
//                 <Th>Actions</Th>
//               </tr>
//             </thead>

//             <tbody>
//               {employees.length === 0 ? (
//                 <tr>
//                   <td colSpan="6" className="py-16 text-center text-gray-500">
//                     <div className="flex flex-col items-center gap-3">
//                       <FiUsers className="text-4xl text-gray-400" />
//                       <p>No employees found</p>
//                       <button
//                         className="border px-4 py-2 rounded-lg hover:bg-gray-50"
//                         onClick={() => setShowModal(true)}
//                       >
//                         Add your first employee
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ) : (
//                 employees.map((emp) => (
//                   <EmployeeRow
//                     key={emp._id}
//                     {...emp}
//                     onEdit={handleEdit}
//                     onDelete={handleDelete}
//                   />
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* ADD EMPLOYEE MODAL */}
//       {showModal && (
//         <AddEmployeeModal
//           onClose={() => setShowModal(false)}
//           refresh={loadEmployees}
//         />
//       )}
//     </div>
//   );
// }

// /* --- COMPONENTS --- */

// function MetricCard({ icon, label, value, badge }) {
//   return (
//     <div className="bg-white p-4 rounded-lg border flex items-center gap-4">
//       <div className="text-2xl text-gray-600">{icon}</div>
//       <div>
//         <p className="text-gray-500">{label}</p>
//         <p className="text-xl font-semibold">{value}</p>
//         {badge && (
//           <span className="text-green-600 text-sm font-medium">{badge}</span>
//         )}
//       </div>
//     </div>
//   );
// }

// function Th({ children }) {
//   return (
//     <th className="px-4 py-3 text-sm font-medium text-gray-600">{children}</th>
//   );
// }

// /* --- ROW WITH EDIT & DELETE --- */
// function EmployeeRow({ _id, fullName, department, role, joiningDate, status, onEdit, onDelete }) {
//   return (
//     <tr className="border-b hover:bg-gray-50 transition">
//       <td className="px-4 py-3">{fullName}</td>
//       <td className="px-4 py-3">{department}</td>
//       <td className="px-4 py-3">{role}</td>
//       <td className="px-4 py-3">{joiningDate}</td>
//       <td className="px-4 py-3">{status}</td>

//       <td className="px-4 py-3 flex gap-3">
//         {/* EDIT */}
//         <button
//           className="p-2 bg-blue-100 text-blue-600 rounded-md hover:bg-blue-200 transition"
//           onClick={() => onEdit(_id)}
//         >
//           <FiEdit size={18} />
//         </button>

//         {/* DELETE */}
//         <button
//           className="p-2 bg-red-100 text-red-600 rounded-md hover:bg-red-200 transition"
//           onClick={() => onDelete(_id)}
//         >
//           <FiTrash size={18} />
//         </button>
//       </td>
//     </tr>
//   );
// }

import { useState, useEffect } from "react";
import { FiUsers, FiCalendar, FiUser } from "react-icons/fi";
import AddEmployeeModal from "./components/AddEmployeeModal";
import EditEmployeeModal from "./components/EditEmployeeModal";
import { getEmployees, deleteEmployee } from "./api";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedRole, setSelectedRole] = useState("");

  const loadEmployees = async () => {
    try {
      const data = await getEmployees();
      setEmployees(data || []);
    } catch (err) {
      console.error(err);
      setEmployees([]);
    }
  };

  // Filter employees based on search and filters
  useEffect(() => {
    let filtered = employees;

    if (searchTerm) {
      filtered = filtered.filter(employee =>
        employee.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.username.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedDepartment) {
      filtered = filtered.filter(employee => employee.department === selectedDepartment);
    }

    if (selectedRole) {
      filtered = filtered.filter(employee => employee.role === selectedRole);
    }

    setFilteredEmployees(filtered);
  }, [employees, searchTerm, selectedDepartment, selectedRole]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const fetchEmployees = async () => {
      await loadEmployees();
    };
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await deleteEmployee(id);
      loadEmployees();
    } catch (err) {
      console.error(err);
      alert("Failed to delete employee");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <h1 className="font-bold text-xl text-blue-600">X-TRACK</h1>
          <nav className="flex gap-6 text-gray-600">
            <button className="font-medium text-blue-600 border-b-2 border-blue-600">
              Employees
            </button>
            <button>Dashboard</button>
            <button>Attendance</button>
            <button>Reports</button>
            <button>Holidays</button>
            <button>Leave</button>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center">
            SA
          </div>
          <div>
            <p className="font-semibold">Super Admin</p>
            <p className="text-sm text-gray-500">Admin</p>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Employee Management</h2>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            + Add Employee
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <input
            className="flex-1 border rounded-lg px-3 py-2 bg-white"
            placeholder="Search employees..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="border px-3 py-2 rounded-lg"
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
          >
            <option value="">All Departments</option>
            {[...new Set(employees.map(emp => emp.department).filter(Boolean))].map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
          <select
            className="border px-3 py-2 rounded-lg"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
          >
            <option value="">All Roles</option>
            {[...new Set(employees.map(emp => emp.role).filter(Boolean))].map(role => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <MetricCard icon={<FiUsers />} label="Total Employees" value={employees.length} />
          <MetricCard
            icon={<FiUsers />}
            label="Active"
            value={employees.filter((e) => e.status === "Active").length}
            badge="Active"
          />
          <MetricCard icon={<FiCalendar />} label="Departments" value={"0"} />
          <MetricCard icon={<FiUser />} label="Managers" value={"0"} badge="Manager" />
        </div>

        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gray-100 text-left">
              <tr>
                <Th>Employee</Th>
                <Th>Department</Th>
                <Th>Role</Th>
                <Th>Joining Date</Th>
                <Th>Status</Th>
                <Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-16 text-center text-gray-500">
                    <div className="flex flex-col items-center gap-3">
                      <FiUsers className="text-4xl text-gray-400" />
                      <p>No employees found</p>
                      <button
                        className="border px-4 py-2 rounded-lg hover:bg-gray-50"
                        onClick={() => setShowAddModal(true)}
                      >
                        Add your first employee
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => (
                  <EmployeeRow
                    key={emp._id}
                    employee={emp}
                    onEdit={() => setEditEmployee(emp)}
                    onDelete={() => handleDelete(emp._id)}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <AddEmployeeModal
          onClose={() => setShowAddModal(false)}
          refresh={loadEmployees}
        />
      )}
      {editEmployee && (
        <EditEmployeeModal
          employee={editEmployee}
          onClose={() => setEditEmployee(null)}
          refresh={loadEmployees}
        />
      )}
    </div>
  );
}

function MetricCard({ icon, label, value, badge }) {
  return (
    <div className="bg-white p-4 rounded-lg border flex items-center gap-4">
      <div className="text-2xl text-gray-600">{icon}</div>
      <div>
        <p className="text-gray-500">{label}</p>
        <p className="text-xl font-semibold">{value}</p>
        {badge && <span className="text-green-600 text-sm font-medium">{badge}</span>}
      </div>
    </div>
  );
}

function Th({ children }) {
  return <th className="px-4 py-3 text-sm font-medium text-gray-600">{children}</th>;
}

function EmployeeRow({ employee, onEdit, onDelete }) {
  const { fullName, department, role, joiningDate, status } = employee;
  return (
    <tr className="border-b">
      <td className="px-4 py-3">{fullName}</td>
      <td className="px-4 py-3">{department}</td>
      <td className="px-4 py-3">{role}</td>
      <td className="px-4 py-3">{new Date(joiningDate).toLocaleDateString()}</td>
      <td className="px-4 py-3">{status || "Active"}</td>
      <td className="px-4 py-3 flex gap-2">
        <button
          className="bg-yellow-400 text-white px-2 py-1 rounded"
          onClick={onEdit}
        >
          Edit
        </button>
        <button
          className="bg-red-500 text-white px-2 py-1 rounded"
          onClick={onDelete}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
