import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import * as XLSX from "xlsx";

export default function MovieDetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch("/media/files/movies_db.xlsx") // SAME path as MoviesPage
      .then((res) => res.arrayBuffer())
      .then((data) => {
        const workbook = XLSX.read(data, { type: "array" });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(sheet);
        const found = jsonData.find(
          (m) => String(m.id).trim() === String(id).trim()
        );
        setMovie(found);
      });
  }, [id]);

  if (!movie) return <p className="text-center mt-5 text-white">Chargement...</p>;

  return (
    <div className="container my-5 text-center text-white">
      <h1>{movie.title} ({movie.year})</h1>
      <img
        src={movie.image_url}
        alt={movie.title}
        style={{ width: "50%", borderRadius: "10px" }}
      />
      <p className="mt-3">⭐ {movie.rating}</p>
      <p>{movie.summary}</p>
      <p><strong>Genre:</strong> &nbsp;{movie.genre}</p>
    </div>
  );
}
