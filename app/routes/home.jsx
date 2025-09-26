import { Form, Link, useActionData, useNavigation } from "react-router";
import { useEffect, useRef } from "react";

export async function action({ request }) {
  const formData = await request.formData();
  const query = formData.get("q");

  if (!query || query.trim() === "") {
    return { error: "Veuillez saisir un titre de film" };
  }

  const apiKey = import.meta.env.VITE_OMDB_API_KEY;

  const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`);
  const data = await response.json();

  if (data.Response === "False") {
    return { error: data.Error };
  }
  return { movies: data.Search };
}

export default function Home() {
  const actionData = useActionData();
  const navigation = useNavigation();
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const isSearching = navigation.state === "submitting";

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8"> Recherche de Films </h1>

      <Form method="post" className="mb-8">
        <div className="flex gap-2">
          <input ref={inputRef} name="q" type="text" placeholder="Tapez le nom d'un film..." className="flex-1 border border-gray-300 rounded px-3 py-2" disabled={isSearching}/>
          <button
            type="submit" disabled={isSearching} className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 disabled:opacity-50"> {isSearching ? "Recherche..." : "Rechercher"}
          </button>
        </div>
      </Form>

      {actionData?.error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {actionData.error}
        </div>
      )}
      {actionData?.movies && (
        <div>
          <h2 className="text-xl font-semibold mb-4"> Résultats ({actionData.movies.length} films trouvés) </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {actionData.movies.map((movie) => (
              <div key={movie.imdbID} className="border rounded-lg p-4">
                <Link to={`/movie/${movie.imdbID}`}>
                  <div className="mb-3">
                    {movie.Poster !== "N/A" ? (
                      <img src={movie.Poster} alt={movie.Title} className="w-full h-64 object-cover rounded"/>
                    ) : (
                      <div className="w-full h-64 bg-gray-200 rounded flex items-center justify-center">
                        <span className="text-gray-500">Pas d'image</span>
                      </div>
                    )}
                  </div>

                  <h3 className="font-semibold text-lg mb-1">{movie.Title}</h3>
                  <p className="text-gray-600">{movie.Year}</p>
                  <p className="text-sm text-gray-500 capitalize">{movie.Type}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}