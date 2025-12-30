import { useState } from "react";
import useFetch from "../hooks/useFetch";
import RecipeCard from "../component/RecipeCard";
import type { Recipe } from "../types/index";
import LoadingSpinner from "../component/LoadingSpenner";
import ErrorMessage from "../component/ErrorMessage";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading, error } = useFetch<{ meals: Recipe[] }>(
    searchTerm ? `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}` : ""
  );

  const handleSearch = () => {
    setSearchTerm(query.trim());
  };

  return (
    <div className="search-page">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for a recipe..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {isLoading && <p><LoadingSpinner/></p>}
      {error && <p><ErrorMessage message={error.message}/></p>}
      {data?.meals?.length === 0 && <p>No meals found.</p>}

      <div className="recipe-grid">
        {data?.meals?.map((meal) => (
          <RecipeCard
            key={meal.idMeal}
            idMeal={meal.idMeal}
            strMeal={meal.strMeal}
            strCategory={meal.strCategory}
            strArea={meal.strArea}
            strMealThumb={meal.strMealThumb}
          />
        ))}
      </div>
    </div>
  );
}
