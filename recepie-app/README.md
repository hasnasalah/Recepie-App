# Recipe App 

A React + TypeScript recipe application that allows users to lookup meals by category, search for recipes, view detailed recipe details, and save favorite meals.  
The app uses data from **TheMealDB API** and showing routing, custom hooks, state management, and reusable components.

---

## Features

- lookup recipes by category
- Search for meals
- View detailed recipe page
- Add and remove recipes from favorites
- navigation using React Router
- Loading and error handling
-  component structure

## Technologies Used

- React
- TypeScript
- React Router
- Custom React Hooks
- Context API
- CSS

## Project Structure

- `pages/` – Page-level components (Home, Category, Search, Recipe Detail, Favorites)
- `components/` – Reusable UI components
- `hooks/` – Custom hooks (e.g. `useFetch`)
- `context/` – Global state management (Favorites)
- `types/` – Shared TypeScript types
- `css/` – Styling files

## Reflection

### 1. The most challenging part of the project

The most challenging part of this project was handling **routing with dynamic parameters and API edge cases at the same time**. managing routes like `/recipe/:mealId` while also handling API responses where the data could be `null` required careful conditional checks.  

I learned the importance of:
- check routes are correct to avoid “No routes matched location” errors
- check for `null` API responses to avoid crashes

This challenge helped me improve my debugging skills and better understand API behavior.

---

### 2. Design decision explanation

One important design decision I made was creating a **custom `useFetch` hook** instead of fetching data directly inside each component.

I chose this approach because:
- It keeps components clean and focused on UI logic
- It avoids duplicating fetch, loading, and error-handling logic

Similarly, I used **Context API** for managing favorite recipes so that favorites could be accessed and updated from multiple pages without prop drilling.

## Future Improvements

- Improve UI styling and responsiveness
- Add pagination or infinite scrolling
- Enhance error messages and empty states

**Hasna Ben Jillali**  
 ## Aknowlege
 I would like to thank my friend **Shakira** for her help with the logic used to handle the ingredients and measurements arrays in the recipe detail page.
