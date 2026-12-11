import { Favorite } from './favoritesSlice';

const STORAGE_KEY = 'cocktail-finder:favorites';

export function loadFavorites(): Favorite[] {
    try {
        const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
        return Array.isArray(parsed) ? (parsed as Favorite[]) : [];
    } catch {
        return [];
    }
}

export function saveFavorites(favorites: Favorite[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}
