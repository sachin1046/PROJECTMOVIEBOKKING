import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/movie.css";
import { toast } from "react-toastify";

const AddShow = () => {
  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [formData, setFormData] = useState({
    movieId: "",
    theaterId: "",
    showTime: "",
    price: ""
  });

  useEffect(() => {
    // Fetch movies and theaters for select dropdowns
    axios.get("http://localhost:8080/film/movies")
      .then(res => setMovies(res.data))
      .catch(() => toast.error("Failed to load movies"));

    axios.get("http://localhost:8080/theater/all")
      .then(res => setTheaters(res.data))
      .catch(() => toast.error("Failed to load theaters"));
  }, []);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { movieId, theaterId, showTime, price } = formData;
    axios.post(`http://localhost:8080/show/add/${movieId}/${theaterId}`, { showTime, price })
      .then(res => toast.success("Show added successfully"))
      .catch(err => {
        console.error(err);
        toast.error("Error adding show");
      });
  };

  return (

    <div>
      <div className="header">🎬 Movie Booking App</div>
    <div className="container">
      <h2>Add Show</h2>
      <form onSubmit={handleSubmit}>
        <select name="movieId" value={formData.movieId} onChange={handleChange} required>
          <option value="">Select Movie</option>
          {movies.map(movie => (
            <option key={movie.movieid} value={movie.movieid}>{movie.moviename}</option>
          ))}
        </select>

        <select name="theaterId" value={formData.theaterId} onChange={handleChange} required>
          <option value="">Select Theater</option>
          {theaters.map(theater => (
            <option key={theater.theaterid} value={theater.theaterid}>{theater.name}</option>
          ))}
        </select>

        <input type="text" name="showTime" placeholder="Show Time (e.g. 21:00)" value={formData.showTime} onChange={handleChange} required />
        <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required />

        <button type="submit">Add Show</button>
      </form>
    </div>
     </div>
  );
};

export default AddShow;