import {Routes,Route} from "react-router-dom";
import './App.css';
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import RecipieDetailPage from "./pages/RecepieDetail";
import FavPage from "./pages/FavoritesPage";
import NavBar from "./component/NavBar";
import SearchPage from "./pages/SearchPage";

function App() {

  return (
    <>
    <NavBar/>
     <Routes>
  <Route path="/" element={<HomePage/>}/>
   <Route path="/home" element={<HomePage/>}/>
   <Route path="/category/:categoryName" element={<CategoryPage/>}/>
  <Route path="/favorite" element={<FavPage/>} />
  <Route path="/search" element={<SearchPage/>}/>
  <Route path="/recipe/:mealId" element={<RecipieDetailPage/>}/>




     </Routes>
    </>
  )
}

export default App
