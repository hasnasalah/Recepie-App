import { useParams } from "react-router-dom";
import { useContext } from "react";
import FavContext from "../context/FavoriteContext";
import useFetch from "../hooks/useFetch";
import LoadingSpenner from "../component/LoadingSpenner";
import ErrorMessage from "../component/ErrorMessage";
import type { Recipe } from "../types/index";
import "../css/home.css";

export default function RecipieDetailPage(){
      const favoritesContext = useContext(FavContext)!;
const {addFavorite, removeFavorite, isFavorite}=favoritesContext;
    const { mealId } = useParams<{ mealId: string}>();
       const mealUrl=`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`;
     const { data, isLoading, error } =useFetch<{ meals: Recipe[]| null}>(mealUrl);
       if (isLoading) return <LoadingSpenner/>;
     if (error) return (<ErrorMessage message={error.message}/>)

   if (!data || !data.meals) {
  return <p className="No-meals-Found">No meals Found!!</p>;
}
  const meal = data!.meals[0]!;
   const isFavorited = isFavorite(meal.idMeal);
   const handleFav=()=>{
if(isFavorited)
  {
    removeFavorite(meal.idMeal);
  }
  else{
    addFavorite(meal.idMeal);
  }



   }
 const ingredients: { ingredient: string; measure: string }[] = [];

for (let i = 1; i <= 20; i++) {
  const ingredient = meal[`strIngredient${i}` as keyof Recipe];
  const measure = meal[`strMeasure${i}` as keyof Recipe];

  if (ingredient && ingredient.trim() !== "") {
    ingredients.push({
      ingredient,
      measure: measure ?? "",
    });
  }
}

     return(
        <>
         <div className="recipe-detail">
         <h1>{meal.strMeal}</h1>
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        
        <h2>Instructiond</h2>
        <p>{meal.strInstructions}</p>
        <h2>Ingredients: </h2>
        <ul>
            {
                ingredients.map((ingr,index)=>
                <li key={index}>
                    {ingr.measure} {ingr.ingredient}
                </li>)
            }
        </ul>
        {meal.strYoutube&&
        <p>
          <a href={meal.strYoutube}>Watch On Youtube</a>  
         
         </p>}
       <div className="FavBtns">
       <button onClick={handleFav}
    
          className={`px-4 py-2 rounded text-white transition font-semibold
            ${
              isFavorited
                ? "bg-red-600 hover:bg-red-500"
                : "bg-green-700 hover:bg-green-500"
            }`}
        >
          {isFavorited ? "Favorited ❤️" : "Add to Favorites"}
        </button>
       
       </div>
        </div>
        
        </>
    );
}