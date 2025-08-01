"use client";

import React, { useEffect, useState } from "react";
import MovieCard from "component/MovieCard";

export default function Page() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("batman"); // default search
  const [loading, setLoading] = useState(false);

  const addToWatchlist = (movie) => {
    console.log("Added to watchlist:", movie.show.name);
  };

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://api.tvmaze.com/search/shows?q=${query}`
        );
        const data = await res.json();
        setMovies(data);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  return (
    <>
      {/* {JSON.stringify(movies)} */}
      <div className="container my-5">
        <h2 className="mb-4">Search Results for: {query}</h2>

        {loading && <p>Loading movies...</p>}

        <div className="d-flex flex-wrap gap-3">
          {movies.map((item, index) => (
            <MovieCard
              key={index}
              movie={item}
              onAdd={() => addToWatchlist(item)}
            />
          ))}
        </div>
      </div>
    </>
  );
}
