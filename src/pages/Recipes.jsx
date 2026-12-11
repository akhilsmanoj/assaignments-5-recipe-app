import { useState, useEffect } from "react";
import axios from "axios";
import RecipeCard from "../components/RecipeCard";

function Recipes({ favourites, toggleFavourite }) {

  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {

    if (!query) return;

    const fetchRecipes = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
        );

        setData(res.data.meals || []);

      } catch (err) {
        setError("Something went wrong!");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();

  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setQuery(search);
  };

  return (
    <div className="container">

      <h1>Search Recipes</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter recipe name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit">Search</button>

      </form>

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      <div className="recipes">

        {data.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            favourites={favourites}
            toggleFavourite={toggleFavourite}
          />
        ))}

      </div>

      {!loading && query && data.length === 0 && !error && (
        <p>No recipes found!</p>
      )}

    </div>
  );
}

export default Recipes;
