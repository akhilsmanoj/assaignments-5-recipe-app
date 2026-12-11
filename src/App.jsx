import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import RecipeDetail from "./pages/RecipeDetail";
import Favourites from "./pages/Favourites";

import "./App.css";

function App() {

  const [favourites, setFavourites] = useState([]);

  const toggleFavourite = (recipe) => {

    const exists = favourites.find(
      (item) => item.idMeal === recipe.idMeal
    );

    if (exists) {
      setFavourites(
        favourites.filter(
          (item) => item.idMeal !== recipe.idMeal
        )
      );
    } else {
      setFavourites([...favourites, recipe]);
    }

  };

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/recipes"
          element={
            <Recipes
              favourites={favourites}
              toggleFavourite={toggleFavourite}
            />
          }
        />

        <Route
          path="/recipes/:id"
          element={<RecipeDetail />}
        />

        <Route
          path="/favourites"
          element={
            <Favourites
              favourites={favourites}
              toggleFavourite={toggleFavourite}
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;