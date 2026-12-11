import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>Welcome to Recipe App</h1>

      <p>Find your favourite recipes here.</p>

      <Link to="/recipes">
        <button>Explore Recipes</button>
      </Link>
    </div>
  );
}

export default Home;