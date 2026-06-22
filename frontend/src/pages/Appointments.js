import React, { useState } from "react";
import axios from "axios";

function Appointments() {

  const [data, setData] = useState({
    patient_id: "",
    doctor_id: "",
    appointment_date: ""
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/book-appointment",
        data
      );

      alert(response.data.message);

    } catch (error) {
      alert("Booking Failed");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Book Appointment</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="number"
          name="patient_id"
          className="form-control mb-3"
          placeholder="Patient ID"
          onChange={handleChange}
        />

        <input
          type="number"
          name="doctor_id"
          className="form-control mb-3"
          placeholder="Doctor ID"
          onChange={handleChange}
        />

        <input
          type="date"
          name="appointment_date"
          className="form-control mb-3"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="btn btn-primary"
        >
          Book Appointment
        </button>

      </form>

    </div>
  );
}

export default Appointments;