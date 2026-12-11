import RecipeCard from "../components/RecipeCard";

function Favourites({ favourites, toggleFavourite }) {

  return (
    <div className="container">

      <h1>My Favourites</h1>

      {favourites.length === 0 && (
        <p>No favourites added yet!</p>
      )}

      <div className="recipes">

        {favourites.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            favourites={favourites}
            toggleFavourite={toggleFavourite}
          />
        ))}

      </div>

    </div>
  );
}

export default Favourites;