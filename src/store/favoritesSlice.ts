import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Favorite {
    id: string;
    name: string;
    thumb: string;
}

const MAX_FAVORITES = 12;

const favoritesSlice = createSlice({
    name: 'favorites',
    initialState: [] as Favorite[],
    reducers: {
        toggleFavorite(state, action: PayloadAction<Favorite>) {
            const position = state.findIndex(favorite => favorite.id === action.payload.id);
            if (position >= 0) {
                state.splice(position, 1);
                return;
            }
            state.push(action.payload);
            if (state.length > MAX_FAVORITES) {
                state.shift();
            }
        },
    },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
