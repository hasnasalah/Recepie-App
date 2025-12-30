import { useContext ,useEffect,useState} from "react";
import FavContext from "../context/FavoriteContext";
import RecipeCard from "../component/RecipeCard";
import type{Recipe} from "../types/index"



export default function FavPage(){
      const favoritesContext = useContext(FavContext)!;
          const { favorites } = favoritesContext;
           const [favoriteMeals, setFavoriteMeals] = useState<Recipe[]>([]);

if(favorites.length===0) return(<p>There is No Favorite Meal</p>)
     useEffect(() => {
  async function fetchFavorites() {
    const meals: Recipe[] = [];
    for (const id of favorites) {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await res.json();
      if (data.meals?.[0]) meals.push(data.meals[0]);
    }
    setFavoriteMeals(meals);
  }

  if (favorites.length > 0) fetchFavorites();
}, [favorites]);
      
   return (
    <div className="recipe-grid">
      {favoriteMeals.map((meal) => (
        <RecipeCard  key={meal.idMeal}
          idMeal={meal.idMeal}
          strMeal={meal.strMeal}
          strCategory={meal.strCategory}
          strArea={meal.strArea}
          strMealThumb={meal.strMealThumb} />
      ))}
    </div>
   );
}