import React, { useState } from "react";
import axios from "axios";

function Register() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/register",
        formData
      );

      alert(response.data.message);
    } catch (error) {
      console.log(error);
      alert("Registration Failed");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Patient Registration</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          className="form-control mb-3"
          placeholder="Enter Name"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          className="form-control mb-3"
          placeholder="Enter Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          className="form-control mb-3"
          placeholder="Enter Password"
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          className="form-control mb-3"
          placeholder="Enter Phone Number"
          onChange={handleChange}
        />

        <button type="submit" className="btn btn-primary">
          Register
        </button>

      </form>
    </div>
  );
}

export default Register;