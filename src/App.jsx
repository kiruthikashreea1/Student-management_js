import { useState } from "react";

import Navbar from "./component/Navbar.jsx";
import Sidebar from "./component/Sidebar.jsx";
import Dashboard from "./component/Dashboard.jsx";
import StudentForm from "./component/Studentform.jsx";
import StudentList from "./component/StudentList.jsx";
import Footer from "./component/Footer.jsx";

import "./App.css";
function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Bharu", registerNo: "101", department: "MCA" },
    { id: 2, name: "Kavi", registerNo: "102", department: "MBA" },
    {id: 3,name : "Rose", registerNo:"103", department:"Mcom"},
     {id: 3,name : "Shree", registerNo:"104", department:"MCA"}
  ]);

  function addStudent(student) {
    setStudents([...students, student]);
  }

  return (
    <>
      <Navbar />

      <Dashboard students={students} />

      <div className="layout">
        <Sidebar />

        <main className="main-content">
          <StudentForm addStudent={addStudent} />
          <StudentList students={students} />

          
        </main>
      </div>

      <Footer />
    </>
  );
}

export default App;
