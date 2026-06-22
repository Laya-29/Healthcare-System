import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditDoctor() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState({
    name: "",
    specialization: "",
    email: ""
  });

  useEffect(() => {
    fetchDoctor();
  }, []);

  const fetchDoctor = async () => {

    try {

      const response = await axios.get(
        `http://127.0.0.1:5000/doctor/${id}`
      );

      setDoctor(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleChange = (e) => {

    setDoctor({
      ...doctor,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.put(
        `http://127.0.0.1:5000/update-doctor/${id}`,
        doctor
      );

      alert(response.data.message);

      navigate("/doctors");

    } catch (error) {

      alert("Update Failed");

    }

  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2>Edit Doctor</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            value={doctor.name}
            onChange={handleChange}
            className="form-control mb-3"
            placeholder="Doctor Name"
          />

          <input
            type="text"
            name="specialization"
            value={doctor.specialization}
            onChange={handleChange}
            className="form-control mb-3"
            placeholder="Specialization"
          />

          <input
            type="email"
            name="email"
            value={doctor.email}
            onChange={handleChange}
            className="form-control mb-3"
            placeholder="Email"
          />

          <button
            type="submit"
            className="btn btn-success"
          >
            Update Doctor
          </button>

        </form>

      </div>

    </div>
  );
}

export default EditDoctor;