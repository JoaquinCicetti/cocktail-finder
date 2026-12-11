import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import favoritesReducer from './favoritesSlice';
import { loadFavorites, saveFavorites } from './savedFavorites';
import searchReducer from './searchSlice';

export function createStore(favorites = loadFavorites()) {
    return configureStore({
        reducer: {
            search: searchReducer,
            favorites: favoritesReducer,
        },
        preloadedState: { favorites },
    });
}

export const store = createStore();

let savedFavorites = store.getState().favorites;

store.subscribe(() => {
    const favorites = store.getState().favorites;
    if (favorites === savedFavorites) {
        return;
    }
    savedFavorites = favorites;
    saveFavorites(favorites);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
