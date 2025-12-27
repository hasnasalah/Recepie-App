import {Routes,Route} from "react-router-dom";
import './App.css';
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import RecipieDetailPage from "./pages/RecepieDetail";
import FavPage from "./pages/FavoritesPage";
import NavBar from "./component/NavBar";

function App() {

  return (
    <>
    <NavBar/>
     <Routes>
  <Route path="/" element={<HomePage/>}/>
  <Route path="/category/:categoryName" element={<CategoryPage/>}/>
  <Route path="/recepie/:recepieID" element={<RecipieDetailPage/>}/>
  <Route path="/favotite" element={<FavPage/>} />




     </Routes>
    </>
  )
}

export default App
