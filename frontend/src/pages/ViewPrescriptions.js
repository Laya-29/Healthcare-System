import React, { useEffect, useState } from "react";
import axios from "axios";

function ViewPrescriptions() {

  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/prescriptions")
      .then((response) => {
        setPrescriptions(response.data);
      });
  }, []);

  return (
    <div className="container mt-5">

      <h2>Prescriptions</h2>

      <table className="table table-bordered">

        <thead>
          <tr>
            <th>ID</th>
            <th>Appointment ID</th>
            <th>Medicine</th>
            <th>Remarks</th>
          </tr>
        </thead>

        <tbody>

          {prescriptions.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.appointment_id}</td>
              <td>{p.medicine}</td>
              <td>{p.remarks}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ViewPrescriptions;