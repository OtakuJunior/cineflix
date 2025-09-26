import { Link, useLoaderData } from "react-router";

export async function loader({ params }) {
  const apiKey = import.meta.env.VITE_OMDB_API_KEY;
  const id = params.imdbID;
  const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${id}`);
  const movie = await res.json();
  return movie;
}

export default function MovieDetails() {
  const movie = useLoaderData();

  return (
    <main className="container mx-auto pt-16 p-4 max-w-3xl">
      <Link to="/" className="text-blue-600 hover:underline">← Retour</Link>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1">
          <div className="aspect-[2/3] bg-gray-100 overflow-hidden rounded">
            {movie.Poster && movie.Poster !== "N/A" ? (
              <img src={movie.Poster} alt={movie.Title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                Pas d'affiche
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-2">
          <h1 className="text-2xl font-semibold">{movie.Title}</h1>
          <p className="text-gray-700 mt-1">Année: {movie.Year}</p>
          <p className="mt-2"><span className="font-medium">Note IMDb:</span> {movie.imdbRating}</p>
          <p className="mt-4 leading-relaxed">{movie.Plot}</p>
        </div>
      </div>
    </main>
  );
}
