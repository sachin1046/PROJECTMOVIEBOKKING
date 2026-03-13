import React, { useState } from "react";
import axios from "axios";
import "../styles/movie.css";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

 const navigate= useNavigate();
  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/book/login", formData)
      .then(res => {
        const role = res.data;
        if (role === "ADMIN") {
          toast.success("Welcome Admin!");
          // redirect to admin page logic here
navigate("/addmovie");

        } else if (role === "USER") {
          toast.success("Welcome User!");
          // redirect to user dashboard logic here
        } else {
          toast.error(role);
        }
      })
      .catch(err => {
        console.error(err);
        toast.error("Login failed");
      });
  };

  return (
    <div>
      <div className="header">🎬 Movie Booking App</div>
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
        <button type="submit">Login</button>
      </form>
    </div>
    </div>
  );
};

export default Login;