export default function EmployeeList({ employees }) {
  console.log("EmployeeList received employees:", employees);
  return (
    <div className="bg-white shadow-md rounded p-4">
      <h2 className="text-lg font-semibold mb-4">Employee List ({employees.length} employees)</h2>
      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="py-2 text-left">Name</th>
              <th className="py-2 text-left">Email</th>
              <th className="py-2 text-left">Department</th>
              <th className="py-2 text-left">Role</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id} className="border-b">
                <td className="py-2">{emp.fullName}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>{emp.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
