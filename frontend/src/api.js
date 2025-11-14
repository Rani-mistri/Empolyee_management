// const API = "http://localhost:5000/api/employees";

// export const getEmployees = async () => {
//   const res = await fetch(API);
//   if (!res.ok) {
//     throw new Error(`HTTP error! status: ${res.status}`);
//   }
//   return res.json();
// };

// export const addEmployee = async (formData) => {
//   const res = await fetch(API, {
//     method: "POST",
//     body: formData,
//   });
//   if (!res.ok) {
//     throw new Error(`HTTP error! status: ${res.status}`);
//   }
//   return res.json();
// };

const API = "http://localhost:5000/api/employees";

export const getEmployees = async () => {
  const res = await fetch(API);
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json();
};

export const addEmployee = async (formData) => {
  const res = await fetch(API, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json();
};

export const updateEmployee = async (id, formData) => {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json();
};

export const deleteEmployee = async (id) => {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json();
};

