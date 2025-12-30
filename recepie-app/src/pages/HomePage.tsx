import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import LoadingSpinner from "../component/LoadingSpenner";
import ErrorMessage from "../component/ErrorMessage";
import type { Category } from "../types/index";
import "../css/home.css";

export default function HomePage(){
    const categoriesUrl="https://www.themealdb.com/api/json/v1/1/categories.php";
     const { data, isLoading, error } =useFetch<{ categories: Category[] }>(categoriesUrl);
     if(isLoading) return <LoadingSpinner/>;
     if (error) return (<ErrorMessage message={error.message}/>)
    return(
        <>
        <div className="home">
            <h1>Recepie Categories</h1>
              <div className="categories-grid">
            {data?.categories.map(category=>
            <Link 
             key={category.idCategory}
            to={`/category/${category.strCategory}`}
            className="category-card">
                <img src={category.strCategoryThumb} alt={category.strCategory}/>
                <h3>{category.strCategory}</h3>
            </Link>
         )}

        </div>

        </div>
        </>
    );
}