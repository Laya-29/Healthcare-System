import React, { useState } from "react";
import axios from "axios";

function Login() {

  const [data, setData] = useState({
    email: "",
    password: ""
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
        "http://127.0.0.1:5000/login",
        data
      );

      alert(response.data.message);

    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Patient Login</h2>

      <form onSubmit={handleSubmit}>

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

        <button
          type="submit"
          className="btn btn-success"
        >
          Login
        </button>

      </form>
    </div>
  );
}

export default Login;