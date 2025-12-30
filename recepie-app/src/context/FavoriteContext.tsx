import { createContext } from "react";
import type { FavContextType, FavProviderProps } from "../types/index";
import { useLocalStorage } from "../hooks/useLocalStorage";

const FavContext = createContext<FavContextType | undefined>(undefined);

export const FavProvider = ({ children }: FavProviderProps) => {
  const [favorites, setFavorites] = useLocalStorage<string[]>("favorites", []);

  const addFavorite = (id: string) => {
    if (!favorites.includes(id)) {
      setFavorites([...favorites, id]);
    }
  };

  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter(fav => fav !== id));
  };

  const isFavorite = (id: string) => favorites.includes(id);

  return (
    <FavContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavContext.Provider>
  );
};

export default FavContext;
