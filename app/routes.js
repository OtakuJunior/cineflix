import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("/movie/:imdbID", "routes/movie.$imdbID.jsx"),
];



