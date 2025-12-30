import type{RecipeCardProps} from "../types/index";
import {Link} from "react-router-dom";
import "../css/recipeCard.css"
export default function RecipeCard({idMeal,strMeal,strCategory,strArea,strMealThumb,}:RecipeCardProps){




    return(
<>
 <Link to={`/recipe/${idMeal}`} className="recipe-card">
 <img src={strMealThumb}   
      alt={strMeal}
    className="recipe-image"/>
<h3>{strMeal}</h3>
<div>
   {strCategory  && (
          <p className="recipe-meta">{strCategory} </p>
        )}
    {strArea &&(<p className="recipe-meta">{strArea}</p>)}
      </div>

</Link>
</>

    );
}