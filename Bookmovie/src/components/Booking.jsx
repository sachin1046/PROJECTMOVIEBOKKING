import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "../styles/movie.css";

const Booking = () => {
  const [userId, setUserId] = useState("");

  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [shows, setShows] = useState([]);

  const [selectedMovie, setSelectedMovie] = useState("");
  const [selectedTheater, setSelectedTheater] = useState("");
  const [selectedShow, setSelectedShow] = useState("");

  const [selectedSeats, setSelectedSeats] = useState([]);
  const seats = ["A1","A2","A3","A4","B1","B2","B3","B4"];

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const movieRes = await axios.get("http://localhost:8080/book/getmovies");
        const theaterRes = await axios.get("http://localhost:8080/book/gettheaters");
        const showRes = await axios.get("http://localhost:8080/book/getshows");

        // Normalize backend data
        setMovies(Array.isArray(movieRes.data) ? movieRes.data : []);
        setTheaters(Array.isArray(theaterRes.data) ? theaterRes.data : []);

        // Transform shows to include movieId and theaterId at top level
        const normalizedShows = Array.isArray(showRes.data) ? showRes.data.map(show => ({
          showid: show.showid,
          showTime: show.showTime || show.show_time,
          price: show.price,
          movieId: show.movie ? (show.movie.id || show.movie.movieid) : null,
          theaterId: show.theater ? (show.theater.id || show.theater.theaterid) : null
        })) : [];
        setShows(normalizedShows);

      } catch (err) {
        console.error("Error fetching data:", err);
        toast.error("Failed to load movies, theaters, or shows");
      }
    };

    fetchData();
  }, []);

  const handleSeatSelection = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!userId || !selectedMovie || !selectedTheater || !selectedShow || selectedSeats.length === 0) {
      toast.error("Please fill all fields and select at least one seat");
      return;
    }

    const bookingData = {
      bookedSeats: selectedSeats.map(seat => ({ seatNumber: seat }))
    };

    try {
      await axios.post(
        `http://localhost:8080/book/booking/${userId}/${selectedMovie}/${selectedTheater}/${selectedShow}`,
        bookingData
      );
      toast.success("Booking Successful 🎉");
      setSelectedSeats([]);
      setSelectedMovie("");
      setSelectedTheater("");
      setSelectedShow("");
      setUserId("");
    } catch (err) {
      console.error("Booking error:", err);
      toast.error("Booking Failed");
    }
  };

  return (
    <div>
      <div className="header">🎬 Movie Booking App</div>
      <div className="container">
        <h2>Book Ticket</h2>
        <form onSubmit={handleBooking}>

          <input
            type="number"
            placeholder="Enter User ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
          />

          <select value={selectedMovie} onChange={(e) => setSelectedMovie(e.target.value)}>
            <option value="">Select Movie</option>
            {movies.map(movie => (
              <option key={movie.id || movie.movieid} value={movie.id || movie.movieid}>
                {movie.moviename || movie.name}
              </option>
            ))}
          </select>

          <select value={selectedTheater} onChange={(e) => setSelectedTheater(e.target.value)}>
            <option value="">Select Theater</option>
            {theaters.map(theater => (
              <option key={theater.id || theater.theaterid} value={theater.id || theater.theaterid}>
                {theater.theaterName || theater.name}
              </option>
            ))}
          </select>

          <select value={selectedShow} onChange={(e) => setSelectedShow(e.target.value)}>
            <option value="">Select Show</option>
            {shows
              .filter(show => show.movieId == selectedMovie && show.theaterId == selectedTheater)
              .map(show => (
                <option key={show.showid} value={show.showid}>
                  {show.showTime} - ₹{show.price}
                </option>
              ))
            }
          </select>

          <h4>Select Seats</h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "15px" }}>
            {seats.map(seat => (
              <button
                type="button"
                key={seat}
                onClick={() => handleSeatSelection(seat)}
                className={selectedSeats.includes(seat) ? "selected-seat" : ""}
              >
                {seat}
              </button>
            ))}
          </div>

          <button type="submit">Book</button>
        </form>
      </div>
    </div>
  );
};

export default Booking;