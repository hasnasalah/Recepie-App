


import { NavLink } from "react-router-dom";
export default function NavBar(){

       
  return(
    <nav className="navbar">
  <div className="nav-links">
    <NavLink to="/home" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
    <NavLink to="/category" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Category</NavLink>
    <NavLink to="/Favorite" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Favorite</NavLink>
        
  </div>
</nav>





  );






}