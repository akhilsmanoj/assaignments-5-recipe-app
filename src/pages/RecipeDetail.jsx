import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function RecipeDetail() {

  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchRecipe = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );

        setRecipe(res.data.meals?.[0] || null);

      } catch (err) {
        setError("Something went wrong!");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();

  }, [id]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!recipe) {
    return <p>Recipe not found!</p>;
  }

  return (
    <div className="container">

      <h1>{recipe.strMeal}</h1>

      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        width="300"
      />

      <h3>Category: {recipe.strCategory}</h3>

      <h3>Area: {recipe.strArea}</h3>

      <h2>Instructions</h2>

      <p>{recipe.strInstructions}</p>

    </div>
  );
}

export default RecipeDetail;