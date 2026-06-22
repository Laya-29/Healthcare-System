import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {

  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    appointments: 0
  });

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/dashboard")
      .then((response) => {
        setStats(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="container mt-5">

      <h2>Admin Dashboard</h2>

      <div className="row">

        <div className="col-md-4">
          <div className="card p-3 text-center">
            <h4>Total Patients</h4>
            <h2>{stats.patients}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 text-center">
            <h4>Total Doctors</h4>
            <h2>{stats.doctors}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 text-center">
            <h4>Total Appointments</h4>
            <h2>{stats.appointments}</h2>
          </div>
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;