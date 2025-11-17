import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MovieProps } from "./types";

interface FavoritesState {
  favorites: MovieProps[];
}

const initialState: FavoritesState = {
  favorites: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<MovieProps>) => {
      if (
        !state.favorites.find((m: MovieProps) => m.id === action.payload.id)
      ) {
        state.favorites.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter(
        (m: MovieProps) => m.id !== action.payload,
      );
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
