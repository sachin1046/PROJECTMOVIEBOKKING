import React, { useState } from "react";
import axios from "axios";
import "../styles/movie.css";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const UserRegistration = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:8080/book/addusers", formData)
      .then(res => {
        toast.success("User registered successfully 🎉");
        navigate("/bookticket");

        // clear form
        setFormData({
          name: "",
          email: "",
          password: ""
        });
      })
      .catch(err => {
        console.error(err);
        toast.error("Registration failed ❌");
      });
  };

  return (
    <div>
      <div className="header">🎬 Movie Booking App</div>

      <div className="container">
        <h2>User Registration</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Register</button>

        </form>
      </div>
    </div>
  );
};

export default UserRegistration;