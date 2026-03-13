import React, { useState } from "react";
import axios from "axios";
import "../styles/movie.css";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";

const AddMovie = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    moviename: "",
    language: "",
    duration: "",
    releasedate: "",
    imageUrl: "https://images.unsplash.com/photo-1635863138275-d9b33299680b?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/book/addmovie", formData)
      .then(res => toast.success(res.data.message || "Movie Added Successfully"))
      .catch(err => {
        console.error(err);
        toast.error("Error adding movie");
      });
  };

  const goToMovies = () => {
    navigate("/Listmovies");
  };

  return (
    <div>
      <div className="header">🎬 Movie Booking App</div>

      <div className="container">
        <h2>Add Movie</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Movie Name" name="moviename" value={formData.moviename} onChange={handleChange} />
          <input type="text" placeholder="Language" name="language" value={formData.language} onChange={handleChange} />
          <input type="text" placeholder="Duration" name="duration" value={formData.duration} onChange={handleChange} />
          <input type="text" placeholder="Release Date" name="releasedate" value={formData.releasedate} onChange={handleChange} />
          <input
  type="text"
  placeholder="Image URL (CDN link)"
  name="imageUrl"
  value={formData.imageUrl}
  onChange={handleChange}
/>

          <button type="submit">Add Movie</button>
        </form>

        {/* New Button */}
        <button className="view-btn" onClick={goToMovies}>
          View Movies
        </button>

      </div>
    </div>
  );
};

export default AddMovie;