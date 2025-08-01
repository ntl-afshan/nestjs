"use client";

import React, { useEffect, useState } from "react";

export default function MovieCard({ movie, onAdd }) {
  const { name, summary, image } = movie.show;
  const [htmlSummary, setHtmlSummary] = useState("");

  useEffect(() => {
    setHtmlSummary(summary || "No summary available");
  }, [summary]);

  return (
    <div className="card mb-4" style={{ maxWidth: "540px" }}>
      <div className="row g-0">
        {image?.medium && (
          <div className="col-md-4">
            <img
              src={image.medium}
              alt={name}
              className="img-fluid rounded-start"
            />
          </div>
        )}
        <div className="col-md-8">
          <div className="card-body">
            <h5 className="card-title">{name}</h5>
            <p
              className="card-text"
              dangerouslySetInnerHTML={{
                __html: htmlSummary,
              }}
            />
            <button className="btn btn-primary" onClick={onAdd}>
              ➕ Add to Watchlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
