import React, { useState } from "react";
import axios from "axios";
import "../styles/movie.css";
import { toast } from "react-toastify";

const AddTheater = () => {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    totalSeats: ""
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/book/addtheaters", formData)
      .then(res => toast.success("Theater added successfully"))
      .catch(err => {
        console.error(err);
        toast.error("Error adding theater");
      });
  };

  return (

     <div>
      <div className="header">🎬 Movie Booking App</div>
    <div className="container">
      <h2>Add Theater</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Theater Name" value={formData.name} onChange={handleChange} required />
        <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
        <input type="number" name="totalSeats" placeholder="Total Seats" value={formData.totalSeats} onChange={handleChange} required />
        <button type="submit">Add Theater</button>
      </form>
    </div>
     </div>
  );
};

export default AddTheater;