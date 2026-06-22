import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Doctors() {

  const [doctors, setDoctors] = useState([]);
  const [specialization, setSpecialization] = useState("");

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:5000/doctors"
      );

      setDoctors(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const searchDoctor = async () => {

    if (specialization === "") {
      fetchDoctors();
      return;
    }

    try {

      const response = await axios.get(
        `http://127.0.0.1:5000/search-doctor/${specialization}`
      );

      setDoctors(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const deleteDoctor = async (id) => {

    try {

      const response = await axios.delete(
        `http://127.0.0.1:5000/delete-doctor/${id}`
      );

      alert(response.data.message);

      fetchDoctors();

    } catch (error) {

      alert("Delete Failed");

    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="text-center mb-4">
          Doctors List
        </h2>

        <div className="row mb-3">

          <div className="col-md-8">
            <input
              type="text"
              className="form-control"
              placeholder="Search by Specialization"
              value={specialization}
              onChange={(e) =>
                setSpecialization(e.target.value)
              }
            />
          </div>

          <div className="col-md-4">
            <button
              className="btn btn-primary w-100"
              onClick={searchDoctor}
            >
              Search
            </button>
          </div>

        </div>

        <table className="table table-bordered table-hover">

          <thead className="table-primary">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Specialization</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {doctors.length > 0 ? (
              doctors.map((doctor) => (
                <tr key={doctor.id}>
                  <td>{doctor.id}</td>
                  <td>{doctor.name}</td>
                  <td>{doctor.specialization}</td>
                  <td>{doctor.email}</td>

                  <td>
                    <Link
                      to={`/edit-doctor/${doctor.id}`}
                      className="btn btn-warning me-2"
                    >
                      Edit
                    </Link>

                    <button
                      className="btn btn-danger"
                      onClick={() =>
                        deleteDoctor(doctor.id)
                      }
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="text-center"
                >
                  No Doctors Found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Doctors;