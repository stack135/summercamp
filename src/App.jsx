import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [college, setCollege] = useState("");
  const [location, setLocation] = useState("");
  const [page, setPage] = useState(1);

  const [totalMembers, setTotalMembers] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
const [range, setRange] = useState("");
  // 🔥 Fetch function
  async function getStudents() {
    try {
      const url =  `https://summer-camp-registration-form.vercel.app/getStudents?search=${search}&college=${college}&location=${location}&page=${page}&limit=10&range=${range}`;

      const res = await fetch(url);
      const data = await res.json();

      setStudents(data.data);
      setTotalMembers(data.totalMembers);
      setTotalPages(data.totalPages);
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    getStudents();
  }, [search, college, location, page,range]);

  return (
    <div >
      <h1>Students Dashboard</h1>

      <h3>Total Members: {totalMembers}</h3>

      {/* Filters */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          placeholder="Search"
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />

        <input
          placeholder="College"
          value={college}
          onChange={(e) => {
            setPage(1);
            setCollege(e.target.value);
          }}
        />

        <input
          placeholder="Location"
          value={location}
          onChange={(e) => {
            setPage(1);
            setLocation(e.target.value);
          }}
        />
        <select
  value={range}
  onChange={(e) => {
    setPage(1);
    setRange(e.target.value);
  }}
>
  <option value="">All Time</option>
  <option value="today">Today</option>
  <option value="7days">Last 7 Days</option>
  <option value="1month">Last 1 Month</option>
  <option value="6months">Last 6 Months</option>
  <option value="1year">Last 1 Year</option>
</select>
      </div>

      {/* Table */}
    <table border="1" width="100%" cellPadding="10">
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>College</th>
      <th>Class</th>
      <th>Parent Name</th>
      <th>Parent Number</th>
      <th>Student Number</th>
      <th>WhatsApp</th>
      <th>Location</th>
      <th>ID</th>
    </tr>
  </thead>

  <tbody>
    {students.map((item) => (
      <tr key={item._id}>
        <td>{item.Student_name}</td>
        <td>{item.Email}</td>
        <td>{item.College_Name}</td>
        <td>{item.Class}</td>
        <td>{item.Parent_name}</td>
        <td>{item.Parent_number}</td>
        <td>{item.Student_number}</td>
        <td>{item.Whatsapp_number}</td>
        <td>{item.location}</td>
        <td>{item._id}</td>
      </tr>
    ))}
  </tbody>
</table>

      {/* Pagination */}
      <div style={{ marginTop: "20px" }}>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span style={{ margin: "0 15px" }}>
          Page {page} / {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;