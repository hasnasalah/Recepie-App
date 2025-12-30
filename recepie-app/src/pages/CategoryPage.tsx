import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import LoadingSpinner from "../component/LoadingSpenner";
import ErrorMessage from "../component/ErrorMessage";
import type { meals } from "../types/index";
import "../css/home.css";
import RecipeCard from "../component/RecipeCard";

export default function CategoryPage(){
    const { categoryName } = useParams<{ categoryName: string}>();
       const mealsUrl=`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`;
     const { data, isLoading, error } =useFetch<{ meals: meals[] }>(mealsUrl);
     if(isLoading) return <LoadingSpinner/>;
     if (error) return (<ErrorMessage message={error.message}/>)
     return(
        <>
        <h1>Category: {categoryName}</h1>
        {data?.meals.map(meal=>
       <RecipeCard idMeal={meal.idMeal} strMeal={meal.strMeal} strCategory={meal.strCategory} strArea={meal.strArea} strMealThumb={meal.strMealThumb}/>)
        }









        </>
    );
}