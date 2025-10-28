import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import MovieContextProvider from "./components/context/MovieContextProvider.jsx";
createRoot(document.getElementById("root")).render(
  <MovieContextProvider>
    <App />
  </MovieContextProvider>
);
