// import { useState } from "react";
// import { addEmployee } from "../api";

// export default function AddEmployeeModal({ onClose, refresh }) {
//   const [form, setForm] = useState({
//     fullName: "",
//     email: "",
//     username: "",
//     password: "",
//     role: "",
//     department: "",
//     joiningDate: "",
//   });

//   const [file, setFile] = useState(null);

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const fd = new FormData();
//     for (let key in form) fd.append(key, form[key]);
//     if (file) fd.append("profilePic", file);

//     await addEmployee(fd);
//     refresh();
//     onClose();
//   };

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black/50">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded shadow-lg w-96"
//       >
//         <h2 className="text-lg font-bold mb-4">Add Employee</h2>

//         <input
//           name="fullName"
//           placeholder="Full Name"
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//         />

//         <input
//           name="email"
//           placeholder="Email"
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//         />

//         <input
//           name="username"
//           placeholder="Username"
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//         />

//         <input
//           name="password"
//           placeholder="Password"
//           type="password"
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//         />

//         <input
//           name="department"
//           placeholder="Department"
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//         />

//         <input
//           name="role"
//           placeholder="Role"
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//         />

//         <input
//           name="joiningDate"
//           type="date"
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//         />

//         <input
//           type="file"
//           onChange={(e) => setFile(e.target.files[0])}
//           className="mb-3"
//         />

//         <div className="flex justify-end gap-2">
//           <button
//             type="button"
//             onClick={onClose}
//             className="px-4 py-2 border rounded"
//           >
//             Cancel
//           </button>
//           <button className="px-4 py-2 bg-blue-600 text-white rounded">
//             Save
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

import { useState } from "react";
import { addEmployee } from "../api";

export default function AddEmployeeModal({ onClose, refresh }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    role: "",
    department: "",
    joiningDate: "",
  });

  const [file, setFile] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Form data:", form);
    console.log("File:", file);

    const fd = new FormData();
    for (let key in form) fd.append(key, form[key]);
    if (file) fd.append("profilePic", file);

    try {
      const result = await addEmployee(fd);
      console.log("Employee added successfully:", result);
      refresh();
      onClose();
    } catch (error) {
      console.error("Error adding employee:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-[700px] rounded-xl shadow-lg p-6 animate-fadeIn"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Add New Employee</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-black text-xl"
          >
            ✕
          </button>
        </div>

        {/* Upload */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 border border-gray-300 rounded-full flex items-center justify-center text-gray-400 text-3xl">
            ⬆
          </div>
          <div>
            <label className="text-blue-600 font-medium cursor-pointer">
              Upload Profile Picture
              <input
                type="file"
                className="hidden"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </label>
            <p className="text-xs text-gray-500">Max 5MB, PNG/JPG only</p>
          </div>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-2 gap-4">

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              name="fullName"
              placeholder="John Doe"
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:ring focus:ring-blue-200 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              name="email"
              placeholder="john@company.com"
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:ring focus:ring-blue-200 outline-none"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Username <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                name="username"
                placeholder="john.doe"
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:ring focus:ring-blue-200 outline-none"
              />
              <span className="absolute right-3 top-2.5 text-gray-400">🔑</span>
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              name="password"
              placeholder="Enter password"
              type="password"
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:ring focus:ring-blue-200 outline-none"
            />
          </div>

          {/* Role */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Role <span className="text-red-500">*</span>
            </label>
            <select
              name="role"
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:ring focus:ring-blue-200 outline-none"
            >
              <option value="">Select role</option>
              <option value="Employee">Employee</option>
              <option value="Manager">Manager</option>
              <option value="HR">HR</option>
            </select>
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Department <span className="text-red-500">*</span>
            </label>
            <input
              name="department"
              placeholder="Engineering"
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:ring focus:ring-blue-200 outline-none"
            />
          </div>

          {/* Joining Date */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Joining Date <span className="text-red-500">*</span>
            </label>
            <input
              name="joiningDate"
              type="date"
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:ring focus:ring-blue-200 outline-none"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Add Employee
          </button>
        </div>
      </form>
    </div>
  );
}


