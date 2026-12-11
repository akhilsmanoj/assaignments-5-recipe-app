import { Link } from "react-router-dom";

function RecipeCard({ recipe, favourites, toggleFavourite }) {

  const isFavourite = favourites.some(
    (item) => item.idMeal === recipe.idMeal
  );

  return (
    <div className="card">

      <Link to={`/recipes/${recipe.idMeal}`}>
        <img src={recipe.strMealThumb} alt={recipe.strMeal} />
        <h3>{recipe.strMeal}</h3>
      </Link>

      <button onClick={() => toggleFavourite(recipe)}>
        {isFavourite ? "Remove Favourite" : "Save to Favourites"}
      </button>

    </div>
  );
}

export default RecipeCard;