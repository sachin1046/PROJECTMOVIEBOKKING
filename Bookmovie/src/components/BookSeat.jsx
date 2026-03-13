import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/movie.css";
import { toast } from "react-toastify";

const BookSeat = () => {
  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [shows, setShows] = useState([]);
  const [formData, setFormData] = useState({
    userId: "",
    movieId: "",
    theaterId: "",
    showId: "",
    bookedSeats: [], // array of seat numbers or ids
  });

  useEffect(() => {
    axios.get("http://localhost:8080/film/movies")
      .then(res => setMovies(res.data))
      .catch(() => toast.error("Failed to load movies"));

    axios.get("http://localhost:8080/theater/all")
      .then(res => setTheaters(res.data))
      .catch(() => toast.error("Failed to load theaters"));
  }, []);

  useEffect(() => {
    if (formData.movieId && formData.theaterId) {
      // fetch shows based on movieId and theaterId
      axios.get(`http://localhost:8080/show/all/${formData.movieId}/${formData.theaterId}`)
        .then(res => setShows(res.data))
        .catch(() => toast.error("Failed to load shows"));
    }
  }, [formData.movieId, formData.theaterId]);

  const handleSeatChange = (e) => {
    // You can customize seat selection UI, here assuming input comma-separated seat numbers
    const seats = e.target.value.split(",").map(s => s.trim());
    setFormData({ ...formData, bookedSeats: seats });
  };

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookingPayload = {
      bookedSeats: formData.bookedSeats.map(seatNum => ({ seatNumber: seatNum })),
    };

    axios.post(`http://localhost:8080/book/booking/${formData.userId}/${formData.movieId}/${formData.theaterId}/${formData.showId}`, bookingPayload)
      .then(res => toast.success("Booking successful"))
      .catch(err => {
        console.error(err);
        toast.error("Booking failed");
      });
  };

  return (

    
     <div>
      <div className="header">🎬 Movie Booking App</div>
    <div className="container">
      <h2>Book Seats</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="userId" placeholder="User ID" value={formData.userId} onChange={handleChange} required />

        <select name="movieId" value={formData.movieId} onChange={handleChange} required>
          <option value="">Select Movie</option>
          {movies.map(m => <option key={m.movieid} value={m.movieid}>{m.moviename}</option>)}
        </select>

        <select name="theaterId" value={formData.theaterId} onChange={handleChange} required>
          <option value="">Select Theater</option>
          {theaters.map(t => <option key={t.theaterid} value={t.theaterid}>{t.name}</option>)}
        </select>

        <select name="showId" value={formData.showId} onChange={handleChange} required>
          <option value="">Select Show</option>
          {shows.map(s => <option key={s.showid} value={s.showid}>{s.showTime} - ₹{s.price}</option>)}
        </select>

        <input type="text" placeholder="Seat Numbers (comma separated)" onChange={handleSeatChange} required />

        <button type="submit">Book Now</button>
      </form>
    </div>
    </div>
  );
};

export default BookSeat;