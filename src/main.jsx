import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import MovieContextProvider from "./components/context/MovieContextProvider.jsx";
import WatchListContextProvider from "./components/context/WatchListContextProvider.jsx";
createRoot(document.getElementById("root")).render(
  <MovieContextProvider>
    <WatchListContextProvider>
    <App />
    </WatchListContextProvider>
  </MovieContextProvider>
);
