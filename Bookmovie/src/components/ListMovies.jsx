import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/movie.css";
import { toast } from "react-toastify";

const ListMovies = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = () => {
    axios.get("http://localhost:8080/book/getmovies")
      .then(res => {
        setMovies(res.data);
      })
      .catch(err => {
        console.error(err);
        toast.error("Error fetching movies");
      });
  };

  return (
    <div>
      <div className="header">🎬 Movie Booking App</div>

      <div className="container">
        <h2>Movie List</h2>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Movie Name</th>
                <th>Language</th>
                <th>Duration</th>
                <th>Release Date</th>
                <th>Poster</th> {/* New header */}
              </tr>
            </thead>

            <tbody>
              {movies.length > 0 ? (
                movies.map((movie, index) => (
                  <tr key={index}>
                    <td>{movie.id}</td>
                    <td>{movie.moviename}</td>
                    <td>{movie.language}</td>
                    <td>{movie.duration}</td>
                    <td>{movie.releasedate}</td>

                    {/* New column for image */}
                    <td>
                      <img
                        src={movie.imageUrl || "https://via.placeholder.com/80x100?text=No+Image"} 
                        alt={movie.moviename}
                        style={{ width: "80px", height: "100px", objectFit: "cover", borderRadius: "4px" }}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No movies found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
};

export default ListMovies;