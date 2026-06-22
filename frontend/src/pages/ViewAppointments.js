import React, { useEffect, useState } from "react";
import axios from "axios";

function ViewAppointments() {

  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = () => {
    axios
      .get("http://127.0.0.1:5000/appointments")
      .then((response) => {
        setAppointments(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const updateStatus = async (id, status) => {

    try {

      const response = await axios.put(
        `http://127.0.0.1:5000/update-status/${id}`,
        {
          status: status
        }
      );

      alert(response.data.message);

      fetchAppointments();

    } catch (error) {

      alert("Failed to Update Status");

    }

  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="text-center mb-4">
          Appointment Tracking
        </h2>

        <table className="table table-bordered table-hover">

          <thead className="table-primary">
            <tr>
              <th>ID</th>
              <th>Patient ID</th>
              <th>Doctor ID</th>
              <th>Appointment Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {appointments.length > 0 ? (
              appointments.map((app) => (
                <tr key={app.id}>
                  <td>{app.id}</td>
                  <td>{app.patient_id}</td>
                  <td>{app.doctor_id}</td>
                  <td>{app.appointment_date}</td>

                  <td>
                    <select
                      className="form-select"
                      value={app.status}
                      onChange={(e) =>
                        updateStatus(
                          app.id,
                          e.target.value
                        )
                      }
                    >
                      <option value="Pending">
                        Pending
                      </option>

                      <option value="Approved">
                        Approved
                      </option>

                      <option value="Completed">
                        Completed
                      </option>

                      <option value="Cancelled">
                        Cancelled
                      </option>
                    </select>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No Appointments Found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ViewAppointments;