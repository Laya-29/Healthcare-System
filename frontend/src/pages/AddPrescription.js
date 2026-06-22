import React, { useState } from "react";
import axios from "axios";

function AddPrescription() {

  const [data, setData] = useState({
    appointment_id: "",
    medicine: "",
    remarks: ""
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
        "http://127.0.0.1:5000/add-prescription",
        data
      );

      alert(response.data.message);

    } catch (error) {
      alert("Failed to Add Prescription");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Add Prescription</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="number"
          name="appointment_id"
          className="form-control mb-3"
          placeholder="Appointment ID"
          onChange={handleChange}
        />

        <input
          type="text"
          name="medicine"
          className="form-control mb-3"
          placeholder="Medicine"
          onChange={handleChange}
        />

        <textarea
          name="remarks"
          className="form-control mb-3"
          placeholder="Remarks"
          onChange={handleChange}
        ></textarea>

        <button
          type="submit"
          className="btn btn-primary"
        >
          Add Prescription
        </button>

      </form>

    </div>
  );
}

export default AddPrescription;